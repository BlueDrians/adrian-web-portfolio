import {
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
} from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"

/** Joint angles in radians. Negative x lifts an arm or a leg forward. */
export type Pose = {
  lean: number
  torso: [number, number]
  head: number
  armR: [number, number, number]
  elbowR: number
  wristR: number
  armL: [number, number, number]
  elbowL: number
  legR: [number, number]
  kneeR: number
  legL: [number, number]
  kneeL: number
}

/** How the robot moves through the air, from -1 to 1 in its own directions */
export type Drift = { forward: number; side: number; rise: number }

type Look = {
  main: string
  light: string
  dark: string
  trim: string
  glow: [number, number, number]
  /** Slim with blade wings, or heavy with boosters */
  build: "slim" | "heavy"
}

type Point = [number, number, number]
type Place = { at?: Point; turn?: Point; color: string }
type Block = Place & {
  size: Point
  /** Width and depth of the top compared with the bottom */
  top?: [number, number]
  /** Moves the top forward or back */
  slant?: number
  cut?: number
}
type Round = Place & {
  /** Radius at the top and bottom, then the height */
  round: Point
  sides?: number
}
type Part = Block | Round

/** Corners of a box with cut edges, so its rims catch the light like armor.
    "plates" holds the place on each flat side, which the shader needs to draw
    the panel lines: across, up, half the width, half the height. */
function boxPoints({ size, top = [1, 1], slant = 0, cut }: Block) {
  const [w, h, d] = size
  const c = cut ?? Math.min(w, h, d) * 0.16
  const ring = (y: number, inset: number) => {
    const along = y / h + 0.5
    const x = (w / 2) * (1 + (top[0] - 1) * along) - inset
    const z = (d / 2) * (1 + (top[1] - 1) * along) - inset
    const s = slant * along
    return [
      [x - c, y, z + s], [x, y, z - c + s], [x, y, -z + c + s], [x - c, y, -z + s],
      [-x + c, y, -z + s], [-x, y, -z + c + s], [-x, y, z - c + s], [-x + c, y, z + s],
    ]
  }
  const rings = [
    ring(-h / 2, c * 0.8), ring(-h / 2 + c, 0), ring(h / 2 - c, 0), ring(h / 2, c * 0.8),
  ]
  const points: number[] = []
  const plates: number[] = []
  const flat = [0, 0, 0, 0]
  const triangle = (corners: number[][], places = [flat, flat, flat]) => {
    corners.forEach((corner) => points.push(...corner))
    places.forEach((place) => plates.push(...place))
  }
  for (let level = 0; level < 3; level++) {
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      const corners = [rings[level][i], rings[level][j], rings[level + 1][i], rings[level + 1][j]]
      const tall = h / 2 - c
      const places = corners.map((_, n) => {
        if (level !== 1 || i % 2 === 0) return flat
        const [from, to] = n < 2 ? [corners[0], corners[1]] : [corners[2], corners[3]]
        const half = Math.hypot(from[0] - to[0], from[2] - to[2]) / 2
        return [n % 2 ? half : -half, n < 2 ? -tall : tall, half, tall]
      })
      triangle([corners[0], corners[1], corners[2]], [places[0], places[1], places[2]])
      triangle([corners[1], corners[3], corners[2]], [places[1], places[3], places[2]])
    }
  }
  for (let i = 1; i < 7; i++) {
    triangle([rings[3][0], rings[3][i], rings[3][i + 1]])
    triangle([rings[0][0], rings[0][i + 1], rings[0][i]])
  }
  return { points, plates }
}

function shape(part: Part) {
  let geometry = new BufferGeometry()
  if ("round" in part) {
    const [top, bottom, height] = part.round
    const indexed = new CylinderGeometry(top, bottom, height, part.sides ?? 12)
    geometry = indexed.toNonIndexed()
    indexed.dispose()
    geometry.deleteAttribute("uv")
    const plates = new Float32Array(geometry.attributes.position.count * 4)
    geometry.setAttribute("plate", new BufferAttribute(plates, 4))
  } else {
    const { points, plates } = boxPoints(part)
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(points), 3))
    geometry.setAttribute("plate", new BufferAttribute(new Float32Array(plates), 4))
  }
  if (part.turn) geometry.rotateX(part.turn[0]).rotateY(part.turn[1]).rotateZ(part.turn[2])
  if (part.at) geometry.translate(...part.at)
  geometry.computeVertexNormals()
  const count = geometry.attributes.position.count
  const tint = new Color(part.color)
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i)
  geometry.setAttribute("color", new BufferAttribute(colors, 3))
  return geometry
}

const mirror = (parts: Part[]): Part[] =>
  parts.flatMap((part) => {
    const [x, y, z] = part.at ?? [0, 0, 0]
    const [a, b, c] = part.turn ?? [0, 0, 0]
    return [part, { ...part, at: [-x, y, z], turn: [a, -b, -c] } as Part]
  })

/** Painted metal with panel lines, rivets and worn rims on every flat side. */
function createArmor() {
  const armor = new MeshStandardMaterial({ vertexColors: true, metalness: 0.5, roughness: 0.4 })
  armor.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 plate;\nvarying vec4 vPlate;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPlate = plate;")
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec4 vPlate;
        float groove(float off, float width) {
          float soft = fwidth(off);
          return (1.0 - smoothstep(width, width + soft, abs(off))) * smoothstep(0.14, 0.03, soft);
        }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float shine = 0.0;
        vec2 half_ = vPlate.zw;
        if (min(half_.x, half_.y) > 0.22) {
          vec2 rim = half_ - abs(vPlate.xy);
          float off = min(rim.x, rim.y);
          float seed = fract(sin(floor(half_.y * 97.0) * 12.9898) * 43758.5);
          float line = groove(off - 0.13, 0.018);
          float inside = step(0.13, off);
          // Tall plates are made of two pieces
          float split = vPlate.y - half_.y * (seed - 0.5) * 0.9;
          if (half_.y > 0.7) {
            line = max(line, groove(split, 0.018) * inside);
            diffuseColor.rgb *= 1.0 - 0.13 * step(0.0, split) * inside;
          }
          if (min(half_.x, half_.y) > 0.42) {
            float rivet = length(rim - 0.27);
            line = max(line, groove(max(rivet - 0.03, 0.0), 0.012) * 0.8);
          }
          diffuseColor.rgb *= 1.0 - 0.72 * line;
          shine = smoothstep(0.07, 0.0, off);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + 0.03, shine);
        }`,
      )
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
        float bright = dot(vColor.rgb, vec3(0.3, 0.5, 0.2));
        // Bare joints are metal, painted plates less so
        metalnessFactor = mix(0.85, 0.3, smoothstep(0.02, 0.12, bright));
        roughnessFactor = mix(roughnessFactor, 0.25, shine);`,
      )
  }
  return armor
}

/** A robot about 18 meters tall that faces +z. Its origin is the hip. */
export function createRobot(look: Look) {
  const { main, light, dark, trim } = look
  const slim = look.build === "slim"
  const steel = "#5d6470"
  const armor = createArmor()
  const lamp = new MeshBasicMaterial({ color: new Color(...look.glow).multiplyScalar(2.2) })
  const geometries: BufferGeometry[] = []
  const solids: Mesh[] = []

  const joint = (parent: Object3D, x: number, y: number, z: number) => {
    const group = new Group()
    group.position.set(x, y, z)
    parent.add(group)
    return group
  }
  const dress = (parent: Object3D, parts: Part[], lit = false) => {
    const pieces = parts.map(shape)
    const geometry = mergeGeometries(pieces)
    pieces.forEach((piece) => piece.dispose())
    geometries.push(geometry)
    const mesh = new Mesh(geometry, lit ? lamp : armor)
    mesh.frustumCulled = false
    mesh.castShadow = mesh.receiveShadow = !lit
    parent.add(mesh)
    solids.push(mesh)
    return mesh
  }
  const SIDEWAYS: Point = [0, 0, Math.PI / 2]
  const FORWARD: Point = [Math.PI / 2, 0, 0]

  const root = new Group()
  const body = joint(root, 0, 0, 0)
  dress(body, [
    { size: [2.2, 1.3, 1.7], color: dark },
    { round: [0.55, 0.55, 3], turn: SIDEWAYS, at: [0, -0.45, 0], color: steel },
    { size: [0.85, 1.7, 0.75], at: [0, -0.35, 1.05], top: [1.35, 1.1], slant: 0.1, color: slim ? trim : main },
    { size: [0.45, 0.5, 0.3], at: [0, 0.05, 1.5], color: light },
    { size: [1, 1.5, 0.5], at: [0, -0.4, -1.25], turn: [0.2, 0, 0], color: dark },
    ...mirror([
      // Front skirt: a plate on a plate, hung from a hinge
      { size: [1.3, 2.1, 0.35], at: [1.1, -0.85, 1.2], turn: [-0.28, 0, 0.06], top: [0.8, 1], color: light },
      { size: [0.9, 1.25, 0.25], at: [1.13, -1.1, 1.48], turn: [-0.28, 0, 0.06], top: [0.8, 1], color: main },
      { round: [0.16, 0.16, 1], turn: SIDEWAYS, at: [1, 0.2, 1.05], color: steel },
      { size: [0.4, 2.4, 1.9], at: [2, -0.75, 0], turn: [0, 0, 0.22], top: [1, 0.7], color: main },
      { size: [0.3, 1.4, 1.1], at: [2.3, -0.95, 0], turn: [0, 0, 0.22], top: [1, 0.7], color: light },
      { size: [1.4, 2.1, 0.35], at: [1, -0.75, -1.2], turn: [0.32, 0, 0], color: main },
      { size: [0.7, 0.9, 0.3], at: [1, -0.95, -1.5], turn: [0.32, 0, 0], color: dark },
    ]),
  ])

  const torso = joint(body, 0, 0.8, 0)
  dress(torso, [
    { round: [0.75, 0.85, 1.2], at: [0, 0.3, 0], color: dark },
    { size: [1.9, 0.45, 1.75], at: [0, 0.25, 0], color: steel },
    { size: [1.7, 0.45, 1.85], at: [0, 0.75, 0.05], color: dark },
    { size: [2.4, 0.6, 2.1], at: [0, 1.15, 0.1], top: [1.1, 1], color: light },
    { size: [3.1, 2.5, 2.2], at: [0, 2.5, 0.05], top: [1.28, 1.05], color: main },
    // Cockpit hatch in three steps
    { size: [1.35, 1.9, 0.8], at: [0, 2.15, 1.2], top: [1.25, 1.1], color: dark },
    { size: [1, 1.2, 0.5], at: [0, 1.95, 1.55], top: [1.25, 0.9], color: slim ? light : main },
    { size: [0.55, 0.35, 0.4], at: [0, 1.25, 1.5], color: trim },
    // Collar
    { size: [1.7, 0.5, 1.9], at: [0, 3.8, -0.05], color: dark },
    { size: [1.3, 0.7, 0.35], at: [0, 3.85, 0.95], turn: [-0.35, 0, 0], top: [1.25, 1], color: light },
    // Backpack
    { size: [2.4, 2.8, 1.2], at: [0, 2.6, -1.75], top: [0.85, 0.8], color: dark },
    { size: [1.1, 2, 0.5], at: [0, 2.8, -2.4], top: [0.8, 0.8], color: main },
    ...mirror([
      { size: [1.3, 1.45, 0.7], at: [1.25, 2.95, 1.2], turn: [-0.18, 0.2, 0], top: [1.1, 0.8], color: main },
      { size: [1.15, 0.7, 0.3], at: [1.28, 2.75, 1.62], turn: [-0.18, 0.2, 0], color: dark },
      // Three fins in each air intake
      ...[-0.2, 0, 0.2].map((y): Part => ({
        size: [1, 0.09, 0.32], at: [1.28, 2.75 + y, 1.72], turn: [0.25, 0.2, 0], cut: 0.02, color: trim,
      })),
      { size: [0.55, 1.2, 1.5], at: [1.6, 1.75, 0.15], turn: [0, 0, 0.25], color: dark },
      { size: [0.9, 0.35, 1.6], at: [1.35, 3.85, -0.1], turn: [0, 0, -0.12], color: light },
      { round: [0.62, 0.62, 0.9], turn: SIDEWAYS, at: [2.15, 3, 0], color: steel },
      // Thruster bells with an inner lip
      { round: [0.42, 0.72, 1.3], at: [0.75, 1.3, -2.55], turn: [0.35, 0, 0], color: steel },
      { round: [0.55, 0.55, 0.3], at: [0.75, 1.75, -2.4], turn: [0.35, 0, 0], color: trim },
      { round: [0.14, 0.14, 1.5], at: [0.95, 3.9, -2], sides: 8, color: steel },
    ]),
  ])
  dress(torso, [
    { size: [0.42, 0.42, 0.16], at: [0, 2.15, 1.82], color: "#fff" },
    ...mirror([
      { round: [0.1, 0.55, 0.1], at: [0.75, 0.68, -2.78], turn: [0.35, 0, 0], color: "#fff" },
      { size: [0.12, 0.7, 0.1], at: [0.62, 2.85, -2.52], cut: 0.02, color: "#fff" },
    ]),
  ], true)

  // Each wing turns on its own hinge at the backpack
  const wings = ([1, -1] as const).map((side) => joint(torso, side * 1.5, 3, -2.4))
  const dressWings = (parts: Part[]) =>
    wings.forEach((wing, i) => {
      const mesh = dress(wing, i ? mirror(parts).filter((_, n) => n % 2) : parts)
      mesh.position.copy(wing.position).negate()
    })
  if (slim) {
    const wing = (size: Point, at: Point, turn: Point, slant: number, color: string): Part[] => [
      { size, at, turn, top: [0.5, 0.25], slant, color },
      // A raised spine makes the blade read as two layers
      { size: [size[0] + 0.14, size[1] * 0.62, size[2] * 0.4], at, turn, top: [0.6, 0.4], slant: slant * 0.5, color: dark },
    ]
    dressWings([
      ...wing([0.26, 8, 1.5], [3.4, 5.6, -3.1], [-0.35, 0, -0.75], -0.9, light),
      ...wing([0.28, 6, 1.3], [4, 2.5, -3.1], [-0.35, 0, -1.35], -0.8, main),
      ...wing([0.26, 5, 1.1], [3.1, -0.3, -3], [-0.3, 0, -2.15], -0.7, light),
      { round: [0.6, 0.6, 1.3], at: [1.55, 3, -2.5], turn: FORWARD, color: steel },
      { size: [1.1, 1.3, 1], at: [1.6, 3, -2.6], color: main },
      { size: [0.5, 2.4, 0.5], at: [1.1, 4.5, -2.3], turn: [0.1, 0, -0.35], top: [0.6, 0.6], color: trim },
    ])
  } else {
    dressWings([
      { size: [1.8, 5.2, 2.1], at: [2.6, 2.7, -3], turn: [0.3, 0, -0.35], top: [0.7, 0.6], color: main },
      { size: [1.2, 3, 0.5], at: [2.75, 2.8, -4.05], turn: [0.3, 0, -0.35], top: [0.8, 1], color: dark },
      { size: [2, 0.5, 2.3], at: [2.25, 1.5, -3.35], turn: [0.3, 0, -0.35], color: trim },
      { round: [0.6, 1, 1.5], at: [1.75, 0, -3.9], turn: [0.3, 0, -0.35], color: steel },
      { round: [0.8, 0.8, 0.35], at: [1.9, 0.5, -3.75], turn: [0.3, 0, -0.35], color: dark },
      { size: [0.3, 4.6, 1.3], at: [4, 4.9, -3.3], turn: [-0.2, 0, -0.5], top: [0.5, 0.2], slant: -0.8, color: dark },
      { size: [0.42, 2.4, 0.7], at: [3.8, 4.5, -3.15], turn: [-0.2, 0, -0.5], top: [0.6, 0.4], slant: -0.3, color: light },
    ])
  }

  const head = joint(torso, 0, 4.1, 0.1)
  dress(head, [
    { round: [0.38, 0.45, 0.7], color: steel },
    { size: [1.2, 1.15, 1.45], at: [0, 0.85, -0.05], top: [0.8, 0.8], color: slim ? light : main },
    { size: [0.5, 0.3, 1.2], at: [0, 1.5, -0.05], top: [0.7, 0.7], color: slim ? main : dark },
    // Brow over a dark eye slot, cheeks and chin below it
    { size: [1.12, 0.22, 0.4], at: [0, 1.13, 0.58], turn: [0.25, 0, 0], color: slim ? light : trim },
    { size: [0.98, 0.34, 0.3], at: [0, 0.88, 0.55], color: "#0c0e13" },
    { size: [0.5, 0.55, 0.45], at: [0, 0.42, 0.62], top: [1.35, 0.9], color: slim ? light : steel },
    { size: [0.3, 0.22, 0.3], at: [0, 0.17, 0.76], color: trim },
    ...mirror([
      { size: [0.26, 0.6, 0.8], at: [0.5, 0.48, 0.3], turn: [0, 0.15, -0.1], color: slim ? light : dark },
      { round: [0.28, 0.28, 0.25], turn: SIDEWAYS, at: [0.62, 0.85, -0.1], color: steel },
      { size: [0.06, 0.06, 0.1], at: [0.1, 0.45, 0.85], cut: 0.01, color: "#0c0e13" },
    ]),
    ...(slim
      ? ([
          { size: [0.16, 1.8, 1], at: [0, 1.95, -0.4], turn: [-0.55, 0, 0], top: [1, 0.25], slant: -0.3, color: main },
          ...mirror([
            { size: [0.14, 2, 0.45], at: [0.78, 1.4, -0.35], turn: [-0.5, 0, -0.2], top: [0.6, 0.3], color: trim },
            { size: [0.2, 0.7, 0.55], at: [0.72, 0.85, -0.2], color: main },
          ]),
        ] as Part[])
      : mirror([
          { size: [0.26, 1.9, 0.6], at: [0.85, 1.75, 0.1], turn: [-0.15, 0, -0.75], top: [0.3, 0.3], color: trim },
          { size: [0.35, 0.95, 1.1], at: [0.7, 0.8, -0.05], color: main },
          { size: [0.2, 0.5, 0.6], at: [0.9, 0.7, 0.05], color: dark },
        ])),
  ])
  dress(head, slim
    ? [
        ...mirror([{ size: [0.38, 0.14, 0.12], at: [0.25, 0.9, 0.7], turn: [0, 0.1, 0.16], cut: 0.03, color: "#fff" }]),
        { size: [0.16, 0.18, 0.12], at: [0, 1.3, 0.72], cut: 0.03, color: "#fff" },
      ]
    : [
        { size: [0.85, 0.08, 0.1], at: [0, 0.88, 0.69], cut: 0.02, color: "#fff" },
        { round: [0.15, 0.15, 0.14], turn: FORWARD, at: [0, 0.88, 0.72], color: "#fff" },
      ], true)

  const arm = (side: 1 | -1) => {
    const shoulder = joint(torso, side * 2.85, 3, 0)
    dress(shoulder, [
      { round: [0.72, 0.72, 1.3], turn: SIDEWAYS, color: steel },
      { size: [2, 1.9, 2.4], at: [side * 0.55, 0.4, 0], turn: [0, 0, side * -0.12], top: [0.75, 0.8], color: main },
      { size: [2.15, 0.4, 2.55], at: [side * 0.45, -0.5, 0], turn: [0, 0, side * -0.12], color: light },
      { size: [0.35, 1.3, 1.5], at: [side * 1.5, 0.45, 0], turn: [0, 0, side * 0.1], top: [1, 0.8], color: light },
      { size: [0.3, 0.6, 0.8], at: [side * 1.72, 0.4, 0], turn: [0, 0, side * 0.1], color: trim },
      { size: [0.8, 0.5, 0.25], at: [side * 0.55, 0.5, 1.15], turn: [-0.2, 0, 0], color: dark },
      ...(slim
        ? ([
            { size: [0.22, 1.6, 0.9], at: [side * 1.5, 1.5, -0.35], turn: [-0.4, 0, side * -0.35], top: [0.6, 0.3], slant: -0.3, color: trim },
          ] as Part[])
        : ([-0.65, 0.05, 0.75].map((z) => ({
            round: [0.02, 0.26, 0.95], sides: 6, at: [side * 1, 1.65, z], turn: [0, 0, side * -0.35], color: trim,
          })) as Part[])),
      // Bare upper arm between two sleeves
      { round: [0.42, 0.42, 2.4], at: [0, -1.5, 0], color: steel },
      { size: [1.05, 1.2, 1.15], at: [0, -1.35, 0], color: dark },
      { size: [0.3, 0.8, 0.8], at: [side * 0.55, -1.35, 0], color: light },
    ])
    const elbow = joint(shoulder, 0, -2.7, 0)
    dress(elbow, [
      { round: [0.52, 0.52, 1.25], turn: SIDEWAYS, color: steel },
      { round: [0.3, 0.3, 1.4], turn: SIDEWAYS, color: trim },
      { size: [0.95, 0.6, 0.45], at: [0, 0.05, -0.55], turn: [0.2, 0, 0], color: main },
      { size: [1.3, 2.3, 1.5], at: [0, -1.55, 0], top: [0.8, 0.8], color: light },
      { size: [0.3, 2.1, 1.1], at: [side * 0.72, -1.5, 0], top: [1, 0.8], color: main },
      { size: [0.9, 1.5, 0.3], at: [0, -1.7, -0.78], color: main },
      { size: [0.5, 0.9, 0.25], at: [0, -1.7, 0.75], color: dark },
      { round: [0.42, 0.55, 0.45], at: [0, -2.75, 0], color: steel },
    ])
    const hand = joint(elbow, 0, -3.1, 0)
    dress(hand, [
      { size: [0.72, 0.6, 0.95], at: [0, -0.1, 0], top: [0.8, 0.85], color: dark },
      { size: [0.25, 0.65, 1], at: [side * 0.42, -0.1, 0], color: main },
      // Four fingers closed around a grip that runs along z, and a thumb
      ...[-0.36, -0.12, 0.12, 0.36].flatMap((z): Part[] => [
        { size: [0.24, 0.46, 0.2], at: [side * 0.4, -0.52, z], cut: 0.05, color: steel },
        { size: [0.5, 0.24, 0.2], at: [side * 0.12, -0.84, z], cut: 0.05, color: dark },
        { size: [0.2, 0.36, 0.2], at: [side * -0.24, -0.66, z], cut: 0.05, color: steel },
      ]),
      { size: [0.24, 0.5, 0.26], at: [side * -0.4, -0.3, 0.3], turn: [0.4, 0, side * 0.2], cut: 0.05, color: dark },
      { size: [0.5, 0.22, 0.24], at: [side * -0.22, -0.55, 0.42], cut: 0.05, color: steel },
    ])
    return { shoulder, elbow, hand }
  }
  const leg = (side: 1 | -1) => {
    const hip = joint(body, side * 1.05, -0.5, 0)
    dress(hip, [
      { round: [0.65, 0.65, 1.2], turn: SIDEWAYS, color: steel },
      { round: [0.5, 0.5, 3.4], at: [0, -1.9, 0], color: steel },
      { size: [1.45, 2.5, 1.75], at: [0, -1.75, 0], top: [1.15, 1.1], color: light },
      { size: [0.9, 1.6, 0.3], at: [0, -1.6, 0.92], top: [1.1, 1], color: slim ? light : main },
      { size: [0.25, 1.5, 1], at: [side * 0.8, -1.6, 0], color: main },
      { size: [1.5, 0.3, 1.8], at: [0, -2.85, 0], color: dark },
    ])
    const knee = joint(hip, 0, -3.7, 0)
    dress(knee, [
      { round: [0.58, 0.58, 1.4], turn: SIDEWAYS, color: steel },
      { round: [0.32, 0.32, 1.6], turn: SIDEWAYS, color: trim },
      // Knee guard in two layers
      { size: [1.25, 1.7, 0.55], at: [0, 0.1, 0.8], top: [0.6, 0.8], color: main },
      { size: [0.75, 1, 0.35], at: [0, 0.05, 1.12], top: [0.5, 0.8], color: trim },
      // Shin, calf with a thruster, and side plates
      { size: [1.85, 3.7, 2.1], at: [0, -2.2, -0.1], top: [0.72, 0.72], slant: 0.1, color: main },
      { size: [0.95, 3.1, 0.45], at: [0, -2, 0.98], turn: [-0.08, 0, 0], top: [0.75, 1], color: light },
      { size: [0.5, 0.8, 0.3], at: [0, -2.9, 1.28], color: dark },
      { size: [0.35, 2.5, 1.3], at: [side * 0.88, -2.35, -0.1], turn: [0, 0, side * 0.07], top: [1, 0.65], color: light },
      { size: [1.15, 2.2, 0.9], at: [0, -1.9, -1.1], top: [0.8, 0.6], color: dark },
      { round: [0.3, 0.48, 0.7], at: [0, -3.1, -1.45], turn: [0.35, 0, 0], color: steel },
      { size: [0.18, 1.5, 0.9], at: [side * 1.05, -1.8, -0.9], turn: [-0.3, 0, 0], top: [0.7, 0.3], slant: -0.3, color: trim },
      // Ankle guard and a foot with a toe and a heel
      { round: [0.55, 0.55, 1.3], turn: SIDEWAYS, at: [0, -4.25, 0], color: steel },
      { size: [1.5, 0.95, 0.5], at: [0, -4.05, 0.9], turn: [-0.35, 0, 0], top: [0.75, 1], color: main },
    ])
    const ankle = joint(knee, 0, -4.25, 0)
    dress(ankle, [
      { size: [1.5, 0.75, 1.7], at: [0, -0.6, 0], top: [0.85, 0.8], color: light },
      { size: [1.55, 0.7, 1.5], at: [0, -0.7, 1.45], top: [0.8, 0.5], slant: -0.3, color: main },
      { size: [1.2, 0.6, 0.7], at: [0, -0.7, -1], top: [0.8, 0.6], color: dark },
      { size: [1.6, 0.18, 3.7], at: [0, -1.05, 0.4], color: dark },
    ])
    return { hip, knee, ankle }
  }
  const armR = arm(-1)
  const armL = arm(1)
  const legR = leg(-1)
  const legL = leg(1)

  const shield = joint(armL.elbow, 1.3, -1.7, 0)
  dress(shield, slim
    ? [
        // A long kite: rim, face, cross and a pointed foot
        { size: [0.3, 5, 3], at: [0, 0.5, 0], top: [1, 0.7], color: light },
        { size: [0.34, 2.8, 2.9], at: [0, -3.2, 0], turn: [Math.PI, 0, 0], top: [1, 0.12], color: light },
        { size: [0.42, 4.5, 2.5], at: [0.06, 0.5, 0], top: [1, 0.7], color: main },
        { size: [0.44, 2.3, 2.4], at: [0.06, -2.9, 0], turn: [Math.PI, 0, 0], top: [1, 0.12], color: main },
        { size: [0.5, 6, 0.4], at: [0.12, -0.5, 0], top: [1, 0.8], color: trim },
        { size: [0.5, 0.45, 2], at: [0.12, 1, 0], color: trim },
        { round: [0.5, 0.5, 0.3], turn: SIDEWAYS, at: [0.35, 1, 0], color: light },
        { size: [0.5, 1.4, 1], at: [-0.35, 0, 0], color: steel },
      ]
    : [
        // A heavy slab with a split face, bolts and a ram at the bottom
        { size: [0.4, 6.6, 3], at: [0, -0.4, 0], top: [1, 0.75], color: dark },
        { size: [0.45, 3, 2.7], at: [0.12, 1.2, 0], top: [1, 0.78], color: main },
        { size: [0.45, 2.9, 2.75], at: [0.12, -1.95, 0], color: main },
        { size: [0.6, 4.2, 0.9], at: [0.2, -0.3, 0], top: [1, 0.7], color: light },
        { size: [0.65, 1.3, 1.5], at: [0.25, 0.2, 0], color: trim },
        ...[-0.7, 0, 0.7].map((z): Part => ({ round: [0.28, 0.03, 1.1], sides: 6, at: [0.05, -4.1, z], color: steel })),
        ...[-1, 1].flatMap((z) => [2, -0.9, -2.8].map((y): Part => ({
          round: [0.14, 0.14, 0.2], turn: SIDEWAYS, sides: 8, at: [0.38, y, z * 0.85], color: steel,
        }))),
        { size: [0.5, 1.4, 1], at: [-0.35, 0, 0], color: steel },
      ])
  dress(shield, [slim
    ? { round: [0.26, 0.26, 0.2], turn: SIDEWAYS, at: [0.5, 1, 0], color: "#fff" }
    : { size: [0.1, 0.25, 0.9], at: [0.58, 0.2, 0], cut: 0.03, color: "#fff" }], true)

  // The barrel points along the forearm (-y); the grip runs through the fist (z)
  const rifle = joint(armR.hand, 0, -0.55, 0)
  const coils = [-4.4, -4.8, -5.2, -5.6]
  dress(rifle, [
    { size: [0.34, 0.5, 1.3], at: [0, 0, 0.05], color: dark },
    { size: [0.14, 0.7, 0.1], at: [0, -0.55, 0.35], cut: 0.03, color: steel },
    ...(slim
      ? ([
          { size: [0.75, 3.4, 1], at: [0, -1, 1.1], color: light },
          { size: [0.85, 1.7, 0.7], at: [0, -1.7, 1.1], color: main },
          { size: [0.5, 1.8, 0.7], at: [0, 1.4, 1], top: [1, 0.7], color: dark },
          { size: [0.5, 2.3, 0.5], at: [0, -3.6, 1.15], color: dark },
          { round: [0.2, 0.2, 4.4], at: [0, -4.9, 1.15], color: steel },
          ...coils.map((y) => ({ round: [0.34, 0.34, 0.16], at: [0, y, 1.15], color: trim })),
          { size: [0.62, 0.9, 0.62], at: [0, -6.8, 1.15], color: light },
          { round: [0.17, 0.17, 1.6], at: [0, -1.1, 1.95], color: dark },
          { round: [0.27, 0.27, 0.4], at: [0, -1.95, 1.95], color: steel },
          { size: [0.4, 0.9, 0.8], at: [0, -2, 0.4], turn: [0.15, 0, 0], color: main },
        ] as Part[])
      : ([
          { size: [1.1, 3.6, 1.3], at: [0, -0.9, 1.25], color: dark },
          { size: [1.25, 1.4, 1], at: [0, -1.6, 1.3], color: main },
          { size: [0.8, 1.3, 0.9], at: [0, 1.4, 1.1], color: main },
          { round: [0.75, 0.75, 0.95], turn: SIDEWAYS, at: [0, -1.7, 0.35], color: steel },
          { round: [0.4, 0.4, 1.05], turn: SIDEWAYS, at: [0, -1.7, 0.35], color: trim },
          ...mirror([{ round: [0.25, 0.25, 4.2], at: [0.3, -4.6, 1.2], color: steel }]),
          { size: [1.15, 0.5, 0.75], at: [0, -3.6, 1.2], color: light },
          { size: [1.15, 0.4, 0.75], at: [0, -5.2, 1.2], color: dark },
          { size: [1.3, 0.8, 0.9], at: [0, -6.8, 1.2], color: main },
          { size: [0.35, 1.5, 0.4], at: [0, -0.9, 2.1], color: trim },
        ] as Part[])),
  ])
  dress(rifle, [
    { size: [slim ? 0.9 : 1.3, 0.9, 0.12], at: [0, -0.4, 1.3], cut: 0.03, color: "#fff" },
    { round: [0.13, 0.13, 0.1], at: [0, -7.25, 1.17], color: "#fff" },
  ], true)
  const muzzle = joint(rifle, 0, -7.4, 1.17)

  const saber = joint(armR.hand, 0, -0.55, 0)
  dress(saber, [
    { round: [0.17, 0.17, 2.1], turn: FORWARD, at: [0, 0, 0.1], color: dark },
    ...[-0.75, 0.62, 0.78].map((z): Part => ({ round: [0.23, 0.23, 0.1], turn: FORWARD, at: [0, 0, z], color: trim })),
    { round: [0.32, 0.22, 0.4], turn: FORWARD, at: [0, 0, 1.1], color: light },
    { size: [slim ? 1 : 0.5, slim ? 0.2 : 0.9, 0.22], at: [0, 0, 0.95], color: steel },
    { round: [0.2, 0.26, 0.25], turn: FORWARD, at: [0, 0, -1], color: light },
  ])
  const blade = joint(saber, 0, 0, 1.3)
  const tip = joint(blade, 0, 0, 13)
  const engine = joint(torso, 0, 1, -3.2)

  return {
    root,
    solids,
    shield,
    rifle,
    saber,
    blade,
    tip,
    muzzle,
    engine,
    pose(p: Pose, { forward, side, rise }: Drift) {
      // The hips turn against the shoulders, and the whole body leans into its path
      const twist = p.torso[1] * -0.4
      body.rotation.set(p.lean + forward * 0.35, twist, side * -0.5, "YXZ")
      torso.rotation.set(p.torso[0] - forward * 0.12, p.torso[1] - twist, side * 0.22)
      head.rotation.set(p.head - forward * 0.25, -p.torso[1] * 0.8, side * 0.2)
      armR.shoulder.rotation.set(...p.armR, "YXZ")
      armR.elbow.rotation.x = p.elbowR
      armR.hand.rotation.x = p.wristR
      armL.shoulder.rotation.set(...p.armL, "YXZ")
      armL.elbow.rotation.x = p.elbowL
      // Legs trail behind: stretched while rising, folded while dropping
      const fold = Math.abs(forward) * 0.3 - rise * 0.45
      legR.hip.rotation.set(p.legR[0] + forward * 0.55, 0, p.legR[1] - side * 0.3)
      legR.knee.rotation.x = Math.max(p.kneeR + fold, 0.05)
      legL.hip.rotation.set(p.legL[0] + forward * 0.45, 0, p.legL[1] - side * 0.3)
      legL.knee.rotation.x = Math.max(p.kneeL + fold * 1.2, 0.05)
      legR.ankle.rotation.x = 0.65 - p.kneeR * 0.3 + rise * 0.25
      legL.ankle.rotation.x = 0.65 - p.kneeL * 0.3 + rise * 0.25
      // Wings fold back with speed and spread to brake
      const spread = (slim ? 1 : 0.35) * (forward * 0.6 - rise * 0.15)
      wings[0].rotation.set(rise * 0.25, spread - side * 0.25, rise * -0.2)
      wings[1].rotation.set(rise * 0.25, -spread - side * 0.25, rise * 0.2)
    },
    dispose() {
      geometries.forEach((geometry) => geometry.dispose())
      armor.dispose()
      lamp.dispose()
    },
  }
}

export type Robot = ReturnType<typeof createRobot>
