import {
  BackSide,
  Color,
  DirectionalLight,
  HalfFloatType,
  HemisphereLight,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  Euler,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
  AdditiveBlending,
} from "three"
import { loadGeometry, STRETCH } from "@/lib/terrain-scene"
import {
  createBeam,
  createDial,
  createGlow,
  createGlowTexture,
  createRibbon,
  createSparks,
  NOISE,
  type Burst,
} from "./effects"
import { createRobot } from "./robot"
import {
  between,
  camera as cameraKeys,
  CLASHES,
  daylight,
  dodge,
  EXPLOSION,
  kick,
  LOCK,
  placement,
  poseOf,
  SHIELD_BREAKS,
  SHOTS,
  spin,
} from "./story"

// The fight happens above the crater. The terrain is in kilometers; the robots
// are in meters and drawn about nine times too large, to be seen from afar.
const KILOMETER = 112.5
const PLACE = new Vector3(0.8, 3.33 * STRETCH, -4.5)
const MAX_PIXELS_WIDE = 1280
const BLUE = new Color(0.25, 0.85, 2.6)
const AMBER = new Color(2.8, 0.75, 0.16)

const AIR = `
  uniform float day;
  uniform float blast;
  ${NOISE}
  vec3 airColor(float height) {
    vec3 night = mix(vec3(0.56, 0.29, 0.26), vec3(0.24, 0.21, 0.39), smoothstep(-0.03, 0.13, height));
    night = mix(night, vec3(0.045, 0.075, 0.17), smoothstep(0.08, 0.5, height));
    vec3 dawn = mix(vec3(0.84, 0.66, 0.66), vec3(0.985, 0.78, 0.58), smoothstep(-0.05, 0.1, height));
    dawn = mix(dawn, vec3(0.45, 0.6, 0.8), smoothstep(0.1, 0.5, height));
    return pow(mix(night, dawn, day), vec3(2.2));
  }`

/** Says with onFile when one of its two files has arrived */
export async function createDuel(canvas: HTMLCanvasElement, onFile: () => void) {
  const renderer = new WebGLRenderer({ canvas, failIfMajorPerformanceCaveat: true })
  renderer.autoClear = false
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  const [geometry, texture] = await Promise.all([
    loadGeometry().finally(onFile),
    new TextureLoader().loadAsync("/terrain/bromo-terrain.webp").finally(onFile),
  ]).catch((error) => {
    renderer.dispose()
    throw error
  })
  texture.flipY = false
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  const scene = new Scene()
  const view = new PerspectiveCamera(54, 1.6, 0.5, 9000)
  const air = { day: { value: 0 }, blast: { value: 0 } }

  const land = new Mesh(
    geometry,
    new ShaderMaterial({
      uniforms: { ...air, colors: { value: texture } },
      vertexShader: `
        varying vec2 place;
        varying vec3 ground;
        varying vec3 toPoint;
        void main() {
          place = uv;
          ground = position;
          vec4 world = modelMatrix * vec4(position, 1.0);
          toPoint = (world.xyz - cameraPosition) / ${KILOMETER.toFixed(1)};
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: `
        uniform sampler2D colors;
        varying vec2 place;
        varying vec3 ground;
        varying vec3 toPoint;
        ${AIR}
        void main() {
          float far = length(toPoint);
          float haze = 1.0 - exp(-max(far - 2.0, 0.0) / mix(22.0, 28.0, day));
          // The model ends at both sides, so it fades into the haze there
          haze = max(haze, 1.0 - smoothstep(0.0, 0.04, min(place.x, 1.0 - place.x)));
          vec3 baked = pow(texture2D(colors, place).rgb, vec3(2.2));
          float detail = noise(vec3(ground.xz * 75.0, 0.0)) - 0.5;
          baked *= 1.0 + detail * 0.5 * exp(-far / 7.0);
          float grey = dot(baked, vec3(0.3, 0.5, 0.2));
          vec3 color = mix(mix(vec3(grey), baked, 0.55) * vec3(0.26, 0.3, 0.46), baked, day);
          float near = length(ground - vec3(${PLACE.toArray().map((v) => v.toFixed(3)).join()}));
          color += baked * vec3(5.0, 2.4, 1.0) * blast * exp(-near / 2.2);
          gl_FragColor = vec4(mix(color, airColor(0.0), haze), 1.0);
        }`,
    }),
  )
  land.scale.setScalar(KILOMETER)
  land.position.copy(PLACE).multiplyScalar(-KILOMETER)
  land.frustumCulled = false

  const sky = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      depthWrite: false,
      uniforms: {
        ...air,
        inverseView: { value: view.matrixWorld },
        inverseProjection: { value: view.projectionMatrixInverse },
      },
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
        ${AIR}
        void main() {
          vec3 look = normalize(direction);
          vec3 color = airColor(look.y);
          vec3 star = look * 190.0;
          float speck = step(0.9965, hash(floor(star))) * smoothstep(0.5, 0.1, length(fract(star) - 0.5));
          color += speck * smoothstep(0.1, 0.45, look.y) * (1.0 - day) * 0.8;
          float height = max(look.y, 0.0) + 0.16;
          float cover = smoothstep(0.02, 0.16, look.y);
          if (cover > 0.0) cover *= smoothstep(0.47, 0.72, clouds(vec3(look.xz / height * 1.1, 3.0)));
          vec3 cloud = mix(vec3(0.035, 0.035, 0.075), vec3(0.75, 0.5, 0.42), day);
          cloud += vec3(0.28, 0.1, 0.06) * smoothstep(0.4, 0.0, look.y) + vec3(1.6, 0.6, 0.25) * blast;
          gl_FragColor = vec4(mix(color, cloud, cover * 0.75), 1.0);
        }`,
    }),
  )
  sky.frustumCulled = false
  sky.renderOrder = 1
  scene.add(land, sky)

  // Something for the armor to reflect: dark sky, a warm horizon, two soft lamps
  const studio = new Scene()
  const dome = new Mesh(
    new SphereGeometry(10, 32, 16),
    new ShaderMaterial({
      side: BackSide,
      vertexShader: `varying vec3 d; void main() { d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec3 d; void main() {
        vec3 c = mix(vec3(0.16, 0.1, 0.1), vec3(0.1, 0.14, 0.3), smoothstep(-0.2, 0.7, d.y));
        c += vec3(1.5, 0.6, 0.28) * exp(-pow(d.y * 5.0, 2.0));
        c += vec3(3.0, 2.6, 2.3) * smoothstep(0.86, 0.95, dot(d, normalize(vec3(-0.8, 0.7, 0.6))));
        c += vec3(0.9, 1.5, 3.0) * smoothstep(0.8, 0.95, dot(d, normalize(vec3(0.9, 0.4, -0.5))));
        gl_FragColor = vec4(c, 1.0); }`,
    }),
  )
  studio.add(dome)
  const generator = new PMREMGenerator(renderer)
  const reflections = generator.fromScene(studio, 0.03)
  generator.dispose()
  dome.geometry.dispose()
  dome.material.dispose()
  scene.environment = reflections.texture
  scene.environmentIntensity = 0.9

  const key = new DirectionalLight("#ffc9a0", 2.6)
  key.position.set(-1, 0.55, 0.9).setLength(200)
  // The parts of a robot shade each other
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.bias = -0.0012
  key.shadow.normalBias = 0.06
  key.shadow.camera.near = 20
  key.shadow.camera.far = 400
  const rim = new DirectionalLight("#7ea6ff", 2.4)
  rim.position.set(0.9, 0.5, -1)
  const fill = new HemisphereLight("#8ea4d8", "#4a3038", 0.9)
  const flare = new PointLight("#ffe2c0", 0, 0, 0)
  scene.add(key, rim, fill, flare)

  const robots = [
    createRobot({ main: "#1b4084", light: "#dfe6ee", dark: "#272d3a", trim: "#e0a23c", glow: [0.3, 1, 1.5], build: "slim" }),
    createRobot({ main: "#ab4012", light: "#4a4650", dark: "#1f1e26", trim: "#e9d3a8", glow: [1.7, 0.6, 0.15], build: "heavy" }),
  ]
  robots.forEach(({ root }) => scene.add(root))

  const line = new Vector3()
  const up = new Vector3()
  const side = new Vector3()
  const basis = new Matrix4()
  const turn = new Quaternion()
  const euler = new Euler()
  /** Leaves the directions of the fight in line, side and up */
  const spot = (who: number, time: number, target: Vector3) => {
    const [gap, yaw, tilt] = placement(time)
    line.set(Math.cos(tilt) * Math.cos(yaw), Math.sin(tilt), Math.cos(tilt) * Math.sin(yaw))
    side.set(-Math.sin(yaw), 0, Math.cos(yaw))
    up.crossVectors(side, line)
    const sign = who ? 1 : -1
    const [rise, step] = dodge(who, time)
    return target.copy(line).multiplyScalar((sign * gap) / 2).addScaledVector(up, rise - 2).addScaledVector(side, step)
  }
  const before = new Vector3()
  const speed = new Vector3()
  /** Puts one robot where it is at a time, without its weapons and lights */
  const pose = (who: number, time: number) => {
    const { root } = robots[who]
    // Its path a moment ago; the body answers a little late
    spot(who, time - 0.011, before)
    spot(who, time - 0.002, speed).sub(before).divideScalar(0.009)
    spot(who, time, root.position)
    const sign = who ? 1 : -1
    const forward = line.multiplyScalar(-sign)
    basis.makeBasis(side.crossVectors(up, forward), up, forward)
    root.quaternion.setFromRotationMatrix(basis)
    const part = (direction: Vector3) => Math.tanh(speed.dot(direction) / 750)
    const drift = { forward: part(forward), side: part(side), rise: part(up) }
    const [flip, roll, yaw] = spin(who, time)
    root.quaternion.multiply(turn.setFromEuler(euler.set(flip, yaw, roll)))
    const angles = poseOf(who, time)
    angles.armR[0] -= kick(who, time) * 0.35
    angles.torso[0] -= kick(who, time) * 0.15
    robots[who].pose(angles, drift)
  }
  const worldOf = (object: { updateWorldMatrix(a: boolean, b: boolean): void; matrixWorld: Matrix4 }, target: Vector3) => {
    object.updateWorldMatrix(true, false)
    return target.setFromMatrixPosition(object.matrixWorld)
  }
  const contact = (time: number, target: Vector3) => {
    target.set(0, 0, 0)
    for (const who of [0, 1]) {
      pose(who, time)
      const base = worldOf(robots[who].blade, new Vector3())
      target.add(base.lerp(worldOf(robots[who].tip, new Vector3()), 0.45).multiplyScalar(0.5))
    }
    return target
  }

  // Where things happen is worked out once, from the same story
  const clashes = CLASHES.map((time) => ({ time, place: contact(time, new Vector3()) }))
  const shots = SHOTS.map(([time, who, rise, step]) => {
    pose(who, time)
    const from = worldOf(robots[who].muzzle, new Vector3())
    pose(1 - who, time)
    const target = robots[1 - who].root.position.clone().add(new Vector3(0, rise + 2, step))
    const hit = time === SHOTS[3][0]
    if (hit) worldOf(robots[0].shield, target)
    const reach = hit ? from.distanceTo(target) : 420
    const beam = createBeam(who ? AMBER : BLUE)
    beam.position.copy(from)
    beam.lookAt(target)
    scene.add(beam)
    return { time, who, from, reach, beam }
  })
  pose(0, SHIELD_BREAKS)
  const shieldPlace = worldOf(robots[0].shield, new Vector3())

  const white = new Color(3, 2.6, 2.1)
  const center = new Vector3()
  const bursts: Burst[] = clashes.flatMap(({ time, place }, i) => {
    const last = i === clashes.length - 1
    return [
      { from: place, born: time, life: last ? 0.05 : 0.022, count: last ? 420 : 150, speed: last ? 70 : i < 2 ? 46 : 20, size: i < 2 ? 1 : 0.3, color: white },
      { from: place, born: time, life: last ? 0.06 : 0.03, count: 90, speed: last ? 50 : 13, size: 0.35, color: AMBER },
    ]
  })
  for (let time = LOCK[0]; time < LOCK[1]; time += 0.004) {
    bursts.push({ from: contact(time, new Vector3()), born: time, life: 0.014, count: 36, speed: 15, size: 0.24, color: white, drift: new Vector3(0, 4, 2) })
  }
  bursts.push(
    { from: shieldPlace, born: SHIELD_BREAKS, life: 0.06, count: 260, speed: 34, size: 0.7, color: new Color(0.5, 1.2, 3) },
    { from: shieldPlace, born: SHIELD_BREAKS, life: 0.05, count: 160, speed: 24, size: 0.5, color: white },
    { from: center, born: EXPLOSION, life: 0.13, count: 1500, speed: 420, size: 2.6, color: AMBER },
    { from: center, born: EXPLOSION, life: 0.1, count: 700, speed: 620, size: 2, color: white },
  )
  for (let time = 0.85; time < EXPLOSION; time += 0.006) {
    bursts.push({ from: center, born: time, life: 0.03, count: 50, speed: 55, size: 0.7, color: white })
  }
  const sparks = createSparks(bursts)
  scene.add(sparks)

  const glowTexture = createGlowTexture()
  const glow = (color: Color) => {
    const made = createGlow(glowTexture, color)
    scene.add(made.sprite)
    return made
  }
  const clashGlow = glow(new Color(2, 1.7, 1.4))
  const ballGlow = glow(new Color(2, 1.5, 1.2))
  const shieldGlow = glow(new Color(0.8, 1.5, 3))
  const colors = [BLUE, AMBER]
  const gear = robots.map((robot, who) => {
    const blade = createBeam(colors[who])
    robot.blade.add(blade)
    const jet = createBeam(colors[who], true)
    jet.rotation.y = Math.PI
    robot.engine.add(jet)
    const slash = createRibbon(14, colors[who])
    const trail = createRibbon(30, colors[who])
    trail.mesh.material.uniforms.round.value = 1
    const final = createBeam(colors[who])
    scene.add(slash.mesh, trail.mesh, final)
    return { blade, jet, slash, trail, final, engine: glow(colors[who]), muzzle: glow(colors[who]) }
  })

  const fire = new Mesh(
    new SphereGeometry(1, 96, 64),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { age: { value: 0 } },
      vertexShader: `
        uniform float age;
        varying vec3 spot;
        varying vec3 normal_;
        varying vec3 eye;
        ${NOISE}
        void main() {
          spot = position;
          vec3 place = position * (0.72 + 0.55 * clouds(position * 2.2 + age * 1.5));
          vec4 seen = modelViewMatrix * vec4(place, 1.0);
          normal_ = normalize(normalMatrix * position);
          eye = normalize(-seen.xyz);
          gl_Position = projectionMatrix * seen;
        }`,
      fragmentShader: `
        uniform float age;
        varying vec3 spot;
        varying vec3 normal_;
        varying vec3 eye;
        ${NOISE}
        void main() {
          float n = clouds(spot * 3.4 + age * 1.5);
          float heat = n * 1.7 - age * 0.95;
          vec3 color = mix(vec3(0.05, 0.035, 0.04), vec3(1.5, 0.24, 0.04), smoothstep(0.0, 0.4, heat));
          color = mix(color, vec3(3.4, 1.7, 0.5), smoothstep(0.35, 0.75, heat));
          color = mix(color, vec3(5.0), smoothstep(0.75, 1.1, heat));
          float edge = smoothstep(0.02, 0.5, dot(normalize(normal_), normalize(eye)));
          float solid = smoothstep(age * 0.62 - 0.12, age * 0.62 + 0.12, n);
          gl_FragColor = vec4(color, edge * solid);
        }`,
    }),
  )
  fire.renderOrder = 3
  const ring = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: 2,
      blending: AdditiveBlending,
      uniforms: { power: { value: 1 } },
      vertexShader: `varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float power; varying vec2 p; void main() {
        float r = length(p);
        float band = smoothstep(0.7, 0.96, r) * smoothstep(1.0, 0.965, r);
        gl_FragColor = vec4(vec3(2.6, 1.5, 0.9) * band * power, 1.0); }`,
    }),
  )
  ring.rotation.set(-1.2, 0.18, 0)
  scene.add(fire, ring)

  const target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: 4 })
  const dial = createDial()
  dial.anisotropy = 4
  const finish = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        picture: { value: target.texture },
        dial: { value: dial },
        aspect: { value: 1.6 },
        rewind: { value: 0 },
        time: { value: 0 },
        flash: { value: 0 },
        wave: { value: new Vector3() },
        focus: { value: new Vector2() },
      },
      vertexShader: `varying vec2 spot; void main() { spot = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: `
        uniform sampler2D picture;
        uniform sampler2D dial;
        uniform float aspect;
        uniform float rewind;
        uniform float time;
        uniform float flash;
        uniform vec3 wave;
        uniform vec2 focus;
        varying vec2 spot;
        float face(vec2 p, float size, float angle) {
          float c = cos(angle), s = sin(angle);
          p = mat2(c, -s, s, c) * p / size;
          vec2 at = p * 0.5 + 0.5;
          return max(abs(p.x), abs(p.y)) < 1.0 ? texture2D(dial, at).a : 0.0;
        }
        float hand(vec2 p, float angle, float reach, float width) {
          vec2 d = vec2(sin(angle), cos(angle));
          float along = dot(p, d);
          float off = abs(dot(p, vec2(d.y, -d.x)));
          float thick = width * (1.0 - clamp(along / reach, 0.0, 1.0) * 0.85);
          return smoothstep(thick + 0.002, thick - 0.002, off) * step(-reach * 0.18, along) * step(along, reach);
        }
        void main() {
          vec2 wide = vec2(aspect, 1.0);
          vec2 uv = spot;
          // Ring of bent air around a hard blow
          vec2 out_ = (uv - focus) * wide;
          float r = length(out_);
          uv -= normalize(out_ + 1e-5) / wide * wave.y * exp(-pow((r - wave.x) / 0.05, 2.0));
          vec2 p = (spot - 0.5) * wide;
          float from = length(p);
          // Time running backward pulls the picture into rings
          uv += p / wide * sin(from * 34.0 + time * 420.0) * 0.007 * rewind;
          vec2 split = (spot - 0.5) * (0.0015 + 0.013 * rewind);
          vec3 color = vec3(
            texture2D(picture, uv + split).r,
            texture2D(picture, uv).g,
            texture2D(picture, uv - split).b);
          float grey = dot(color, vec3(0.25, 0.6, 0.15));
          vec3 spell = mix(vec3(0.05, 0.012, 0.13), vec3(0.42, 0.2, 0.95), smoothstep(0.0, 0.35, grey));
          spell = mix(spell, vec3(1.5, 1.15, 0.75), smoothstep(0.25, 1.1, grey));
          color = mix(color, spell, rewind * 0.72);
          float small = min(aspect, 1.0);
          float size = small * 0.47 * (1.35 - 0.35 * rewind);
          float clock = face(p, size, time * 9.0) * 0.8;
          clock += face(p, size * 0.5, -time * 40.0) * 0.45;
          clock += hand(p, time * 226.0, size * 0.72, 0.007) + hand(p, time * 18.85, size * 0.5, 0.011);
          color += vec3(1.05, 0.72, 0.3) * clock * rewind * 0.6;
          color += vec3(0.4, 0.16, 0.9) * exp(-pow((from - size) / 0.045, 2.0)) * rewind * 0.35;
          color *= 1.0 - smoothstep(0.45, 1.25, from) * 0.45;
          color = mix(color, vec3(2.2, 2.0, 1.8), flash);
          // Keeps dark tones as they are and rolls off the bright ones
          color = mix(color, 1.0 - exp(-color * 1.15), smoothstep(0.3, 1.0, color));
          color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
          float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          gl_FragColor = vec4(color + grain / 110.0, 1.0);
        }`,
    }),
  )
  finish.frustumCulled = false
  const finishScene = new Scene()
  finishScene.add(finish)

  // Echoes of the robots from a moment later, seen while time runs backward
  const GHOSTS = 2
  const ghost = new MeshBasicMaterial({
    color: new Color(0.3, 0.12, 0.75),
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  view.layers.enable(GHOSTS)
  robots.forEach(({ solids }) => solids.forEach((mesh) => mesh.layers.enable(GHOSTS)))

  const a = new Vector3()
  const b = new Vector3()
  const c = new Vector3()
  const eye = new Vector3()
  const origin = new Vector3()
  const wave = finish.material.uniforms.wave.value as Vector3
  let pixelsHigh = 900

  const draw = (time: number, rewind: number) => {
    const aspect = view.aspect
    const [distance, azimuth, tilt, shiftX, shiftY] = cameraKeys(time)
    // Tall screens need more distance to show both robots
    const room = 1 + (Math.max(1, 1.45 / aspect) ** 0.86 - 1) * between(0.15, 0.25, time)
    const away = Math.min(distance * room, Math.max(distance, 500))
    eye.set(Math.sin(azimuth) * Math.cos(tilt), Math.sin(tilt), Math.cos(azimuth) * Math.cos(tilt)).multiplyScalar(away)
    let shake = 0
    for (const clash of clashes) {
      const age = time - clash.time
      if (age >= 0 && clash.time > 0.2) shake += Math.exp(-age / 0.006) * (clash.time > 0.5 ? 2.2 : 0.55)
    }
    if (time >= LOCK[0] && time <= LOCK[1]) shake += 0.12
    if (time >= EXPLOSION) shake += Math.exp(-(time - EXPLOSION) / 0.02) * 9
    view.position.copy(eye)
    view.position.x += Math.sin(time * 9000) * shake
    view.position.y += Math.sin(time * 7000 + 1) * shake
    view.up.set(Math.sin(azimuth * 0.35) * between(0.2, 0.3, time), 1, 0)
    view.lookAt(origin)
    // Turns away a little, so the robots stand beside the text
    const half = Math.tan((view.fov * Math.PI) / 360)
    view.rotateY(Math.atan(shiftX * half * aspect))
    view.rotateX(-Math.atan(shiftY * half))
    view.updateMatrixWorld()
    view.updateProjectionMatrix()

    // Trails come first, because they move the robots through the last moments
    const armed = 1 - between(0.55, 0.58, time)
    const flying = 1 - between(0.24, 0.3, time) * 0.75
    gear.forEach(({ slash, trail }, who) => {
      const robot = robots[who]
      slash.mesh.visible = armed > 0.5
      if (slash.mesh.visible) {
        for (let i = 0; i < slash.samples; i++) {
          pose(who, Math.max(time - (i / (slash.samples - 1)) * 0.009, 0))
          worldOf(robot.blade, a)
          slash.set(i, a, worldOf(robot.tip, b))
        }
        slash.mesh.material.uniforms.power.value = 0.5
      }
      const width = 0.9 + away * 0.0045
      const reach = time < 0.3 ? 0.03 : 0.022
      for (let i = trail.samples - 1; i >= 0; i--) {
        pose(who, time - (i / (trail.samples - 1)) * reach)
        worldOf(robot.engine, a)
        if (i === trail.samples - 1) c.copy(a)
        b.copy(a).sub(c).cross(b.copy(a).sub(view.position)).normalize().multiplyScalar(width)
        c.subVectors(a, c).cross(b.subVectors(view.position, a)).normalize().multiplyScalar(width)
        b.copy(a).add(c)
        const edge = eye.copy(a).sub(c)
        c.copy(a)
        trail.set(i, b, edge)
      }
      trail.mesh.visible = time < EXPLOSION + 0.01
      trail.mesh.material.uniforms.power.value = 0.35 + flying * 0.9
    })

    robots.forEach((robot, who) => {
      pose(who, time)
      const { blade, jet, final, engine, muzzle } = gear[who]
      const grown = armed * (0.86 + 0.14 * Math.sin(time * 5000 + who))
      robot.saber.visible = armed > 0.01
      blade.scale.set(1.5, 1.5, 13.5 * Math.max(armed, 0.001))
      blade.material.uniforms.power.value = grown
      robot.rifle.visible = time > 0.57
      robot.rifle.scale.setScalar(Math.max(between(0.57, 0.595, time), 0.01))
      robot.shield.visible = who === 1 || time < SHIELD_BREAKS
      const thrust = time < EXPLOSION ? 0.55 + 0.45 * flying + 0.12 * Math.sin(time * 3000 + who * 2) : 0
      jet.visible = thrust > 0
      jet.scale.set(2.4, 2.4, 10 * thrust + 0.01)
      robot.root.updateMatrixWorld(true)
      worldOf(robot.engine, a)
      engine.show(a, 9 + view.position.distanceTo(a) * 0.075, thrust * 0.8)
      worldOf(robot.muzzle, b)
      const loading = between(0.825, 0.85, time) * (time < EXPLOSION ? 1 : 0)
      muzzle.show(b, 14 + loading * 16, Math.min(kick(who, time), 1) * 1.4 + loading * 1.3)
      final.visible = time > 0.85 && time < EXPLOSION
      if (final.visible) {
        const push = between(0.85, 0.864, time)
        final.position.copy(b)
        final.lookAt(center)
        const thick = 2.6 + between(0.86, EXPLOSION, time) * 4 + Math.sin(time * 6000 + who) * 0.35
        final.scale.set(thick, thick, Math.max(b.length() * push, 0.01))
      }
    })
    shots.forEach(({ time: fired, reach, beam }) => {
      const age = (time - fired) / 0.022
      beam.visible = age > 0 && age < 1
      if (!beam.visible) return
      const ahead = Math.min(age * 1.9, 1) * reach
      const behind = Math.max(age * 1.9 - 0.45, 0) * reach
      const thick = 1.9 * (1 - age * 0.6)
      const { from } = shots.find((shot) => shot.beam === beam)!
      beam.getWorldDirection(a)
      beam.position.copy(from).addScaledVector(a, Math.min(behind, reach - 0.1))
      beam.scale.set(thick, thick, Math.max(ahead - behind, 0.1))
      beam.material.uniforms.power.value = 1 - age * age
    })

    // The newest clash is the one that lights the scene
    let light = 0
    clashGlow.show(origin, 1, 0)
    for (const { time: struck, place } of clashes) {
      const age = time - struck
      if (age < -0.0005 || age > 0.05) continue
      const power = Math.exp(-age / (struck > 0.5 ? 0.014 : 0.007))
      const size = struck < 0.2 ? 75 : struck > 0.5 ? 110 : 42
      if (power > 0.03) clashGlow.show(place, size, power * 1.2)
      flare.position.copy(place)
      light = power
    }
    if (time > LOCK[0] && time < LOCK[1]) {
      light = 0.6 + 0.3 * Math.sin(time * 8000)
      const a1 = worldOf(robots[0].blade, a).lerp(worldOf(robots[0].tip, b), 0.45)
      const b1 = worldOf(robots[1].blade, c).lerp(worldOf(robots[1].tip, b), 0.45)
      clashGlow.show(a1.lerp(b1, 0.5), 38, light)
      flare.position.copy(a1)
    }
    const hitAge = time - SHIELD_BREAKS
    shieldGlow.show(shieldPlace, 55, hitAge >= 0 ? Math.exp(-hitAge / 0.01) : 0)
    const ball = between(0.862, EXPLOSION, time) * (time < EXPLOSION ? 1 : 0)
    ballGlow.show(center, 40 + ball * 90 + Math.sin(time * 7000) * 4, ball > 0 ? 0.6 + ball : 0)
    if (ball > 0) {
      flare.position.set(0, 0, 4)
      light = 0.5 + ball
    }

    const age = Math.max((time - EXPLOSION) / (1 - EXPLOSION), 0)
    fire.visible = ring.visible = age > 0
    fire.scale.setScalar(20 + 145 * (1 - Math.exp(-age * 5)))
    fire.material.uniforms.age.value = age
    ring.scale.setScalar(20 + 900 * (1 - Math.exp(-age * 2.6)))
    ring.material.uniforms.power.value = (1 - age) ** 1.5
    air.blast.value = ball * 0.25 + (age > 0 ? Math.exp(-age * 2.3) : 0) + light * 0.02
    if (age > 0) light = Math.exp(-age * 2) * 2
    flare.intensity = light * 4.5
    air.day.value = daylight(time)[0]
    key.intensity = 2.2 + air.day.value * 2

    sparks.material.uniforms.time.value = time
    sparks.material.uniforms.pixels.value = pixelsHigh

    const uniforms = finish.material.uniforms
    uniforms.rewind.value = rewind
    uniforms.time.value = time
    uniforms.flash.value = age > 0 ? Math.exp(-age * 9) * 0.96 : between(0.893, EXPLOSION, time) * 0.96
    const blow = time >= EXPLOSION ? age * 1.4 : Math.max(time - LOCK[1], 0) / 0.06
    wave.set(blow * 0.9, blow > 0 && blow < 1 ? 0.045 * (1 - blow) : 0, 0)
    a.copy(origin).project(view)
    uniforms.focus.value.set(a.x / 2 + 0.5, a.y / 2 + 0.5)

    // Only as wide as the fight; from far away nobody sees these shadows
    const reach = Math.min(placement(time)[0] / 2 + 16, 75)
    const box = key.shadow.camera
    box.left = box.bottom = -reach
    box.right = box.top = reach
    box.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate = away < 200

    renderer.setRenderTarget(target)
    renderer.clear()
    renderer.render(scene, view)
    if (rewind > 0.02 && time < EXPLOSION) {
      view.layers.set(GHOSTS)
      scene.overrideMaterial = ghost
      for (const later of [0.005, 0.01]) {
        ghost.opacity = rewind * (later > 0.006 ? 0.28 : 0.5)
        pose(0, time + later)
        pose(1, time + later)
        renderer.render(scene, view)
      }
      scene.overrideMaterial = null
      view.layers.set(0)
      view.layers.enable(GHOSTS)
    }
    renderer.setRenderTarget(null)
    renderer.render(finishScene, view)
  }

  return {
    draw,
    /** Quality 1 is the sharpest picture; less is faster */
    resize(quality: number) {
      const ratio = Math.min(devicePixelRatio, 2, MAX_PIXELS_WIDE / canvas.clientWidth) * quality
      const width = Math.round(canvas.clientWidth * ratio)
      const height = Math.round(canvas.clientHeight * ratio)
      renderer.setSize(width, height, false)
      target.setSize(width, height)
      view.aspect = width / height
      finish.material.uniforms.aspect.value = view.aspect
      pixelsHigh = height
    },
    dispose() {
      for (const top of [scene, finishScene]) {
        top.traverse((object) => {
          const { geometry, material } = object as Mesh
          geometry?.dispose()
          if (material && !Array.isArray(material)) material.dispose()
        })
      }
      robots.forEach((robot) => robot.dispose())
      for (const item of [texture, glowTexture, dial, target, reflections, ghost]) item.dispose()
      renderer.dispose()
    },
  }
}
