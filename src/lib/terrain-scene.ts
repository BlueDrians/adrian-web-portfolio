import {
  BufferAttribute,
  BufferGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three"

// These match scripts/bake_terrain.py
const COLUMNS = 320
const ROWS = 380
const HALF_ANGLE = (42 * Math.PI) / 180
const HEIGHT_OFFSET = 1000

// Width to height, the same as the photo so the page layout fits both
export const ASPECT = 1.25
const MAX_PIXELS_WIDE = 1440
// Mountains look lower in pictures than they feel
export const STRETCH = 1.3

// Positions in kilometers: right, up, and back from the first viewpoint
const PATH = {
  from: { position: new Vector3(0, 2.9 * STRETCH, 0), pitch: -0.1 },
  to: { position: new Vector3(0.1, 3.5 * STRETCH, -2.4), pitch: -0.36 },
}

// Shared by the sky and the haze, so distant land fades into the sky behind it
const SKY = `
  vec3 skyColor(float height) {
    vec3 haze = vec3(0.84, 0.73, 0.76);
    vec3 peach = vec3(0.985, 0.83, 0.68);
    vec3 cream = vec3(0.95, 0.91, 0.82);
    vec3 blue = vec3(0.70, 0.81, 0.93);
    vec3 color = mix(haze, peach, smoothstep(-0.05, 0.09, height));
    color = mix(color, cream, smoothstep(0.06, 0.2, height));
    return mix(color, blue, smoothstep(0.16, 0.44, height));
  }`

export async function loadGeometry() {
  const response = await fetch("/terrain/bromo-terrain.bin")
  if (!response.ok) throw new Error("The terrain did not load")
  const data = new Uint16Array(await response.arrayBuffer())

  const positions = new Float32Array(COLUMNS * ROWS * 3)
  const uvs = new Float32Array(COLUMNS * ROWS * 2)
  const indices = new Uint32Array((COLUMNS - 1) * (ROWS - 1) * 6)
  let index = 0
  for (let row = 0; row < ROWS; row++) {
    const distance = data[row] / 1000
    for (let column = 0; column < COLUMNS; column++) {
      const vertex = row * COLUMNS + column
      const angle = ((column / (COLUMNS - 1)) * 2 - 1) * HALF_ANGLE
      const height = (data[ROWS + vertex] - HEIGHT_OFFSET) / 1000
      positions.set(
        [Math.sin(angle) * distance, height * STRETCH, -Math.cos(angle) * distance],
        vertex * 3,
      )
      uvs.set([column / (COLUMNS - 1), row / (ROWS - 1)], vertex * 2)
      if (row === ROWS - 1 || column === COLUMNS - 1) continue
      const next = vertex + COLUMNS
      indices.set([vertex, vertex + 1, next, next, vertex + 1, next + 1], index)
      index += 6
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  geometry.setAttribute("uv", new BufferAttribute(uvs, 2))
  geometry.setIndex(new BufferAttribute(indices, 1))
  return geometry
}

/** Draws the terrain once per call to draw(), from 0 (start) to 1 (end of the flight). */
export async function createTerrainScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  })

  const [geometry, texture] = await Promise.all([
    loadGeometry(),
    new TextureLoader().loadAsync("/terrain/bromo-terrain.webp"),
  ]).catch((error) => {
    renderer.dispose()
    throw error
  })
  // Row 0 of the picture is the nearest row of the terrain
  texture.flipY = false
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  const land = new Mesh(
    geometry,
    new ShaderMaterial({
      uniforms: { colors: { value: texture } },
      vertexShader: `
        varying vec2 place;
        varying vec2 ground;
        varying vec3 toPoint;
        void main() {
          place = uv;
          ground = position.xz;
          toPoint = position - cameraPosition;
          gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform sampler2D colors;
        varying vec2 place;
        varying vec2 ground;
        varying vec3 toPoint;
        ${SKY}
        float random(vec2 cell) {
          return fract(sin(dot(mod(cell, 512.0), vec2(12.9898, 78.233))) * 43758.5453);
        }
        float noise(vec2 point) {
          vec2 cell = floor(point);
          vec2 inside = smoothstep(0.0, 1.0, fract(point));
          return mix(
            mix(random(cell), random(cell + vec2(1.0, 0.0)), inside.x),
            mix(random(cell + vec2(0.0, 1.0)), random(cell + 1.0), inside.x),
            inside.y
          );
        }
        void main() {
          float far = length(toPoint);
          float haze = 1.0 - exp(-max(far - 2.0, 0.0) / 30.0);
          vec3 color = texture2D(colors, place).rgb;
          // Rocks and shrubs, finer than the picture can hold
          float detail = noise(ground * 75.0) * 0.55 + noise(ground * 170.0) * 0.45 - 0.5;
          color *= 1.0 + detail * 0.34 * exp(-far / 7.0);
          gl_FragColor = vec4(mix(color, skyColor(0.005), haze), 1.0);
        }`,
    }),
  )
  land.frustumCulled = false

  const sky = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      depthWrite: false,
      uniforms: { inverseView: { value: null }, inverseProjection: { value: null } },
      vertexShader: `
        uniform mat4 inverseView;
        uniform mat4 inverseProjection;
        varying vec3 direction;
        void main() {
          vec4 point = inverseProjection * vec4(position.xy, 1.0, 1.0);
          direction = mat3(inverseView) * (point.xyz / point.w);
          gl_Position = vec4(position.xy, 0.99999, 1.0);
        }`,
      fragmentShader: `
        varying vec3 direction;
        ${SKY}
        void main() {
          // A little grain hides the steps in the gradient
          float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          gl_FragColor = vec4(skyColor(normalize(direction).y) + grain / 160.0, 1.0);
        }`,
    }),
  )
  sky.frustumCulled = false
  // After the land, so only the uncovered part is drawn
  sky.renderOrder = 1

  const scene = new Scene()
  scene.add(sky, land)
  const camera = new PerspectiveCamera(54, ASPECT, 0.1, 60)
  sky.material.uniforms.inverseView.value = camera.matrixWorld
  sky.material.uniforms.inverseProjection.value = camera.projectionMatrixInverse

  return {
    resize() {
      const width = Math.min(
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
        MAX_PIXELS_WIDE,
      )
      renderer.setSize(width, Math.round(width / ASPECT), false)
    },
    draw(progress: number) {
      const { from, to } = PATH
      camera.position.lerpVectors(from.position, to.position, progress)
      // Looks down late, so the land stays below the text while the hero holds
      camera.rotation.x = from.pitch + (to.pitch - from.pitch) * progress ** 3
      renderer.render(scene, camera)
    },
    dispose() {
      geometry.dispose()
      texture.dispose()
      land.material.dispose()
      sky.geometry.dispose()
      sky.material.dispose()
      renderer.dispose()
    },
  }
}
