import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  Mesh,
  Points,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  Vector3,
} from "three"

const glowing = { transparent: true, depthWrite: false, blending: AdditiveBlending } as const

export const NOISE = `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float clouds(vec3 p) {
    return noise(p) * 0.5 + noise(p * 2.1) * 0.27 + noise(p * 4.3) * 0.15 + noise(p * 8.7) * 0.08;
  }`

/** A bar of light along +z, one meter long and wide until it is scaled. A flame
    narrows and fades towards its end. */
export function createBeam(color: Color, flame = false) {
  const geometry = new CylinderGeometry(flame ? 0.08 : 0.5, 0.5, 1, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5)
  const material = new ShaderMaterial({
    ...glowing,
    uniforms: { color: { value: color }, power: { value: 1 }, flame: { value: flame ? 1 : 0 } },
    vertexShader: `
      varying vec3 facing;
      varying vec3 eye;
      varying float along;
      void main() {
        along = position.z;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vec3 axis = normalize(mat3(modelViewMatrix) * vec3(0.0, 0.0, 1.0));
        vec3 out_ = mat3(modelViewMatrix) * vec3(position.xy, 0.0);
        facing = normalize(out_ - axis * dot(out_, axis));
        vec3 look = normalize(-view.xyz);
        eye = normalize(look - axis * dot(look, axis));
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      uniform vec3 color;
      uniform float power;
      uniform float flame;
      varying vec3 facing;
      varying vec3 eye;
      varying float along;
      void main() {
        float middle = max(dot(normalize(facing), normalize(eye)), 0.0);
        float ends = smoothstep(0.0, 0.04, along) * smoothstep(1.0, 0.93, along);
        vec3 light = color * pow(middle, 3.0) * 1.3 + vec3(4.0) * smoothstep(0.86, 0.97, middle);
        gl_FragColor = vec4(light * ends * power * mix(1.0, pow(clamp(1.0 - along, 0.0, 1.0), 1.5), flame), 1.0);
      }`,
  })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  return mesh
}

/** A band of light through pairs of points, fading towards its end. */
export function createRibbon(samples: number, color: Color) {
  const geometry = new BufferGeometry()
  const positions = new BufferAttribute(new Float32Array(samples * 6), 3)
  const places = new Float32Array(samples * 4)
  const indices: number[] = []
  for (let i = 0; i < samples; i++) {
    places.set([i / (samples - 1), 0, i / (samples - 1), 1], i * 4)
    if (i) indices.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1)
  }
  geometry.setAttribute("position", positions)
  geometry.setAttribute("place", new BufferAttribute(places, 2))
  geometry.setIndex(indices)
  const material = new ShaderMaterial({
    ...glowing,
    side: DoubleSide,
    uniforms: { color: { value: color }, power: { value: 1 }, round: { value: 0 } },
    vertexShader: `
      attribute vec2 place;
      varying vec2 spot;
      void main() {
        spot = place;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 color;
      uniform float power;
      uniform float round;
      varying vec2 spot;
      void main() {
        float across = mix(spot.y * spot.y, 1.0 - pow(min(abs(spot.y * 2.0 - 1.0), 1.0), 1.5), round);
        float fade = pow(clamp(1.0 - spot.x, 0.0, 1.0), 1.6);
        gl_FragColor = vec4((color + vec3(1.5) * fade * round * across) * across * fade * power, 1.0);
      }`,
  })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  return {
    mesh,
    samples,
    set(i: number, a: Vector3, b: Vector3) {
      positions.setXYZ(i * 2, a.x, a.y, a.z)
      positions.setXYZ(i * 2 + 1, b.x, b.y, b.z)
      positions.needsUpdate = true
    },
  }
}

export type Burst = {
  from: Vector3
  born: number
  life: number
  count: number
  speed: number
  size: number
  color: Color
  drift?: Vector3
}

/** All sparks of the fight in one draw call. Each one knows when it is born. */
export function createSparks(bursts: Burst[]) {
  const total = bursts.reduce((sum, burst) => sum + burst.count, 0)
  const origin = new Float32Array(total * 3)
  const velocity = new Float32Array(total * 3)
  const timing = new Float32Array(total * 3)
  const tint = new Float32Array(total * 3)
  const direction = new Vector3()
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  let i = 0
  for (const burst of bursts) {
    for (let n = 0; n < burst.count; n++, i++) {
      burst.from.toArray(origin, i * 3)
      direction
        .set(random() - 0.5, random() - 0.5, random() - 0.5)
        .normalize()
        .multiplyScalar(burst.speed * (0.15 + random() ** 2))
      if (burst.drift) direction.add(burst.drift)
      direction.toArray(velocity, i * 3)
      timing.set([burst.born, burst.life * (0.35 + 0.65 * random()), burst.size * (0.4 + random())], i * 3)
      burst.color.toArray(tint, i * 3)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(origin, 3))
  geometry.setAttribute("velocity", new BufferAttribute(velocity, 3))
  geometry.setAttribute("timing", new BufferAttribute(timing, 3))
  geometry.setAttribute("tint", new BufferAttribute(tint, 3))
  const material = new ShaderMaterial({
    ...glowing,
    uniforms: { time: { value: 0 }, pixels: { value: 1 } },
    vertexShader: `
      attribute vec3 velocity;
      attribute vec3 timing;
      attribute vec3 tint;
      uniform float time;
      uniform float pixels;
      varying vec3 light;
      void main() {
        float age = (time - timing.x) / timing.y;
        vec3 place = position + velocity * (1.0 - exp(-2.6 * age)) - vec3(0.0, 6.0, 0.0) * age * age;
        vec4 view = modelViewMatrix * vec4(place, 1.0);
        gl_Position = projectionMatrix * view;
        float size = timing.z * pixels / -view.z * (1.0 - age * 0.6);
        // Never thinner than a pixel, only fainter
        gl_PointSize = max(size, 1.5);
        light = tint * pow(1.0 - clamp(age, 0.0, 1.0), 1.5) * min(size / 1.5, 1.0);
        if (age < 0.0 || age > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    fragmentShader: `
      varying vec3 light;
      void main() {
        float off = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(light * (smoothstep(1.0, 0.0, off) + smoothstep(0.45, 0.0, off) * 2.0), 1.0);
      }`,
  })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  return points
}

export function createGlowTexture() {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 128
  const context = canvas.getContext("2d")!
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (let stop = 0; stop <= 1; stop += 0.05) {
    const light = Math.exp(-stop * 6) * (1 - stop) ** 1.5
    gradient.addColorStop(stop, `rgba(255,255,255,${light.toFixed(4)})`)
  }
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}

export function createGlow(texture: CanvasTexture, color: Color) {
  const sprite = new Sprite(new SpriteMaterial({ map: texture, color, ...glowing }))
  const base = color.clone()
  return {
    sprite,
    show(position: Vector3, size: number, power: number) {
      sprite.visible = power > 0.004
      sprite.position.copy(position)
      sprite.scale.setScalar(size)
      sprite.material.color.copy(base).multiplyScalar(power)
    },
  }
}

/** The clock that appears when time runs backward: numerals outside, gears inside. */
export function createDial() {
  const size = 1024
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const c = canvas.getContext("2d")!
  c.translate(size / 2, size / 2)
  c.strokeStyle = c.fillStyle = "#fff"
  const circle = (radius: number, width: number) => {
    c.lineWidth = width
    c.beginPath()
    c.arc(0, 0, radius, 0, Math.PI * 2)
    c.stroke()
  }
  circle(500, 5)
  circle(484, 2)
  circle(382, 3)
  circle(368, 7)
  circle(250, 2)
  for (let i = 0; i < 60; i++) {
    c.save()
    c.rotate((i * Math.PI) / 30)
    const long = i % 5 === 0
    c.fillRect(long ? -4 : -1.5, -366, long ? 8 : 3, long ? 46 : 22)
    c.restore()
  }
  const numerals = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]
  c.font = "bold 74px Georgia, 'Times New Roman', serif"
  c.textAlign = "center"
  c.textBaseline = "middle"
  numerals.forEach((numeral, i) => {
    c.save()
    c.rotate((i * Math.PI) / 6)
    c.fillText(numeral, 0, -430)
    c.restore()
  })
  // A star of two hexagons, the mark of the spell
  c.lineWidth = 3
  for (let turn = 0; turn < 2; turn++) {
    c.beginPath()
    for (let i = 0; i <= 3; i++) {
      const angle = (i * Math.PI * 2) / 3 + turn * Math.PI
      c.lineTo(Math.sin(angle) * 250, -Math.cos(angle) * 250)
    }
    c.stroke()
  }
  return new CanvasTexture(canvas)
}
