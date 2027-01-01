import type { Pose } from "./robot"

/* The whole fight as a function of one number, from 0 (two lights far away) to
   1 (after the explosion). Nothing here depends on the clock, so scrolling back
   plays the same fight in reverse. Distances are in meters. */

type Keys = [time: number, ...values: number[]][]

const ease = (x: number) => x * x * (3 - 2 * x)
export const between = (from: number, to: number, time: number) =>
  ease(Math.min(Math.max((time - from) / (to - from), 0), 1))

/** A curve through all keys. It keeps its speed from one key to the next, so
    nothing stops halfway. Blows are the exception: there the motion speeds up
    until it hits and then bounces back. */
function curve(keys: Keys, { blows = [] as readonly number[], overshoot = 0, delays = [] as number[] } = {}) {
  const width = keys[0].length - 1
  const arrive: number[][] = []
  const leave: number[][] = []
  keys.forEach((key, i) => {
    arrive.push([])
    leave.push([])
    for (let n = 1; n <= width; n++) {
      let speed = 0
      let after = 0
      if (i > 0 && i < keys.length - 1) {
        const h0 = key[0] - keys[i - 1][0]
        const h1 = keys[i + 1][0] - key[0]
        const d0 = (key[n] - keys[i - 1][n]) / h0
        const d1 = (keys[i + 1][n] - key[n]) / h1
        if (d0 * d1 > 0) {
          const w0 = 2 * h1 + h0
          const w1 = h1 + 2 * h0
          speed = (w0 + w1) / (w0 / d0 + w1 / d1)
        } else {
          speed = (overshoot * (h1 * d0 + h0 * d1)) / (h0 + h1)
        }
        after = speed
        if (blows.includes(key[0])) {
          speed = d0 * 1.7
          after = d0 * d1 > 0 ? d1 : d0 * -overshoot
        }
      }
      arrive[i].push(speed)
      leave[i].push(after)
    }
  })
  return (time: number) => {
    const values: number[] = []
    let i = 0
    let last = NaN
    let h = 1
    let a = 0
    let b = 0
    let c = 0
    let d = 0
    for (let n = 0; n < width; n++) {
      const moment = time - (delays[n] ?? 0)
      if (moment !== last) {
        last = moment
        i = 0
        while (i < keys.length - 2 && moment > keys[i + 1][0]) i++
        h = keys[i + 1][0] - keys[i][0]
        const x = Math.min(Math.max((moment - keys[i][0]) / h, 0), 1)
        a = (1 + 2 * x) * (1 - x) ** 2
        b = x * (1 - x) ** 2
        c = x * x * (3 - 2 * x)
        d = x * x * (x - 1)
      }
      values.push(keys[i][n + 1] * a + leave[i][n] * h * b + keys[i + 1][n + 1] * c + arrive[i + 1][n] * h * d)
    }
    return values
  }
}

export const EXPLOSION = 0.9
export const LOCK = [0.47, 0.512] as const
export const SHIELD_BREAKS = 0.69
export const CLASHES = [0.04, 0.12, 0.3, 0.345, 0.39, 0.435, 0.47, 0.512]

/** Time, who fires (0 or 1), and how far up and sideways the shot misses */
export const SHOTS: [number, 0 | 1, number, number][] = [
  [0.622, 0, 9, 4], [0.645, 1, -10, 5], [0.668, 0, -6, -10], [0.68, 1, 0, 0],
  [0.712, 0, 11, -4], [0.724, 0, 5, 9], [0.742, 1, 9, -8], [0.762, 0, -11, 3],
  [0.778, 1, -4, 10], [0.79, 1, 10, 6], [0.805, 0, 7, -9],
]

/** Distance between the robots, then the turn and tilt of the line between them */
export const placement = curve([
  [0, 62, -12.57, 0.5], [0.04, 15, -9.6, -0.2], [0.08, 78, -6.6, -0.5], [0.12, 16, -4, 0.3],
  [0.165, 74, -1.4, 0.3], [0.21, 58, 0, 0.12], [0.255, 38, 0.1, 0.05], [0.285, 31, 0.15, 0.05],
  [0.3, 23.5, 0.15, 0.1], [0.325, 31, -0.1, -0.15], [0.345, 23.5, -0.35, -0.35], [0.37, 32, 0, 0],
  [0.39, 23.5, 0.3, 0.3], [0.415, 32, 0, 0.1], [0.435, 23.5, -0.2, -0.15], [0.455, 29, -0.1, 0],
  [0.47, 24, 0.1, 0], [0.51, 22.5, 0, 0.03], [0.57, 112, 0.1, 0.08], [0.62, 92, 0.2, 0.05],
  [0.7, 96, -0.25, -0.15], [0.76, 88, 0.1, 0.16], [0.83, 100, 0, 0], [0.9, 100, 0, 0],
  [0.94, 190, 0, 0.06], [1, 270, 0, 0.1],
], { blows: CLASHES })

/** Sidesteps of each robot: up and across the line of fire */
const DODGES = [
  curve([
    [0.6, 0, 0], [0.64, 0, 0], [0.655, 12, -6], [0.672, 0, 0], [0.7, -2, 3], [0.735, 0, 0],
    [0.752, -12, 8], [0.77, 6, 0], [0.79, 9, -9], [0.805, -8, -4], [0.83, 0, 0],
  ]),
  curve([
    [0.6, 0, 0], [0.615, 0, 0], [0.632, -11, -6], [0.66, 0, 0], [0.678, 10, 9], [0.705, 0, 0],
    [0.718, -12, 5], [0.735, -4, -11], [0.755, 2, 0], [0.772, 12, -4], [0.8, 0, 3],
    [0.815, -9, 8], [0.84, 0, 0],
  ]),
]
export const dodge = (who: number, time: number) => DODGES[who](time)

/** Extra spin: flip, roll and turn. The second robot whirls into one blow. */
const SPINS = [
  curve([[0, 0, 0.3, 0], [0.08, 0, -0.5, 0], [0.16, 0, 0.5, 0], [0.22, 0, 0, 0], [0.285, 0, -0.18, -0.25],
    [0.3, 0, 0.12, 0.15], [0.325, 0, 0.3, 0.3], [0.345, 0, -0.2, -0.15], [0.37, 0, -0.25, -0.3],
    [0.39, 0, 0.1, 0.2], [0.415, 0, 0.3, 0.35], [0.435, 0, -0.15, -0.2], [0.455, 0, -0.1, -0.3],
    [0.47, 0, 0.05, 0], [0.51, 0, 0.12, 0.1], [0.545, -1.1, 0.7, 0.4], [0.585, 0.15, -0.1, 0],
    [0.64, 0, 0.1, 0], [0.66, 0, 1, 0.2], [0.68, 0, -0.1, 0], [0.74, 0, 0.1, 0], [0.752, 0.1, -1.1, -0.2],
    [0.775, 0, 0.2, 0], [0.8, 0, 0.6, 0.15], [0.83, 0, 0, 0], [0.9, 0.1, 0, 0], [1, -3.4, 1.4, 0.8]]),
  curve([[0, 0, -0.3, 0], [0.08, 0, 0.5, 0], [0.16, 0, -0.5, 0], [0.22, 0, 0, 0], [0.285, 0, 0.3, 0.35],
    [0.3, 0, -0.15, -0.1], [0.325, 0, -0.2, -0.3], [0.345, 0, 0.15, 0.15], [0.358, 0, 0.2, 0.5],
    [0.39, 0, -0.1, -6.28], [0.415, 0, -0.25, -6.6], [0.435, 0, 0.15, -6.1], [0.455, 0, 0.25, -5.95],
    [0.47, 0, -0.05, -6.28], [0.51, 0, -0.12, -6.38], [0.575, -6.5, 0.2, -6.28], [0.6, -6.28, 0, -6.28],
    [0.62, -6.28, 0, -6.28], [0.632, -6.2, -1, -6.4], [0.66, -6.28, 0.1, -6.28], [0.68, -6.28, 0.9, -6.1],
    [0.7, -6.28, 0, -6.28], [0.718, -6.18, -1.1, -6.4], [0.75, -6.28, 0.1, -6.28], [0.772, -6.28, 1, -6.1],
    [0.8, -6.28, 0, -6.28], [0.815, -6.28, -0.8, -6.28], [0.84, -6.28, 0, -6.28], [0.9, -6.18, 0, -6.28],
    [1, -10, -1.2, -7]]),
]
export const spin = (who: number, time: number) => SPINS[who](time)

/** Camera: distance, turn, tilt, then where the robots sit on the screen */
export const camera = curve([
  [0, 470, -0.19, -0.12, 0.32, 0.4], [0.1, 380, -0.14, -0.1, 0.26, 0.26], [0.19, 150, 0.1, 0.02, 0.1, 0.08],
  [0.255, 58, 0.32, 0.1, 0, 0], [0.3, 43, 0.2, 0.12, 0, 0], [0.345, 39, -0.35, -0.06, 0, 0],
  [0.39, 42, 0.35, 0.22, 0, 0], [0.435, 38, -0.3, 0.05, 0, 0], [0.47, 34, -0.1, 0, 0, 0],
  [0.51, 28, 0.12, 0.02, 0, 0], [0.57, 118, 0.25, 0.1, 0, 0], [0.62, 96, 0.38, 0.08, 0, 0],
  [0.7, 102, -0.4, 0.13, 0, 0], [0.78, 94, 0.35, 0.04, 0, 0], [0.85, 100, 0.05, 0.02, 0, 0],
  [0.9, 125, 0, 0.02, 0, 0], [0.94, 320, -0.1, 0, 0.1, 0.1], [1, 480, -0.19, -0.06, 0.24, 0.3],
])

/** How much daylight there is */
export const daylight = curve([[0, 0.2], [0.25, 0.1], [0.89, 0.08], [0.93, 0.75], [1, 0.5]])

const BASE: Pose = {
  lean: 0.15, torso: [0, 0], head: 0,
  armR: [-0.3, 0, -0.25], elbowR: -0.5, wristR: 0,
  armL: [-0.3, 0, 0.25], elbowL: -0.5,
  legR: [0.3, -0.1], kneeR: 0.5, legL: [-0.3, 0.1], kneeL: 0.7,
}
const fly: Pose = { ...BASE, lean: 0.75, head: -0.5, armR: [0.5, 0, -0.35], wristR: 0.5, armL: [0.3, 0, 0.3], legR: [0.25, -0.1], legL: [0.05, 0.1], kneeL: 0.4 }
const guard: Pose = { ...BASE, torso: [0.1, -0.25], armR: [-1, 0.15, -0.2], elbowR: -0.9, wristR: 0.7, armL: [-0.8, -0.3, 0.2], elbowL: -1.1 }
const windHigh: Pose = { ...BASE, lean: 0, torso: [-0.2, -0.6], armR: [-2.6, 0, -0.3], elbowR: -0.8, wristR: 0.4, armL: [-0.9, 0, 0.5], legR: [0.5, -0.15], kneeR: 0.9, legL: [-0.7, 0.1], kneeL: 1 }
const hitHigh: Pose = { ...BASE, lean: 0.3, torso: [0.2, 0.45], armR: [-1.3, 0.15, 0], elbowR: -0.2, wristR: 0.7, armL: [0.3, 0, 0.7], legR: [0.5, -0.1], kneeR: 0.4, legL: [-0.8, 0.1], kneeL: 1.1 }
const windLow: Pose = { ...BASE, lean: 0.2, torso: [0.15, -0.8], armR: [0.5, 0, -0.5], elbowR: -0.5, wristR: 0.9, armL: [-1.1, -0.3, 0.1], legR: [0.2, -0.3], kneeR: 1, legL: [-0.9, 0.2], kneeL: 1.2 }
const hitLow: Pose = { ...BASE, lean: 0.15, torso: [0, 0.5], armR: [-1, 0.1, 0], elbowR: -0.3, wristR: 1.1, armL: [0.2, 0, 0.9], legR: [0.7, -0.1], kneeR: 0.5, legL: [-0.5, 0.2], kneeL: 0.8 }
const lock: Pose = { ...hitHigh, lean: 0.45, armR: [-1.15, 0.2, 0], elbowR: -0.5, wristR: 0.75, armL: [-1.2, -0.5, 0], elbowL: -0.4 }
const thrown: Pose = { ...BASE, lean: -0.5, torso: [-0.4, 0.2], head: 0.4, armR: [-1, 0, -1.3], armL: [-0.9, 0, 1.3], legR: [-0.9, -0.3], kneeR: 0.6, legL: [-0.5, 0.3], kneeL: 0.4 }
const aim: Pose = { ...BASE, torso: [0.05, 0.15], armR: [-1.5, -0.15, 0], elbowR: -0.07, armL: [-0.7, -0.2, 0.3], elbowL: -1.1, kneeR: 0.9 }
const charge: Pose = { ...aim, lean: 0.3, armR: [-1.75, -0.15, 0], elbowR: -0.1, armL: [-1.5, -0.6, 0], elbowL: -0.4, legR: [0.7, -0.3], legL: [-0.5, 0.3] }

const windSide: Pose = { ...BASE, lean: 0.1, torso: [0.05, -1], head: 0.1, armR: [-1.1, -0.7, -0.9], elbowR: -0.9, wristR: 1.3, armL: [-1.3, -0.2, 0.2], elbowL: -0.6, legR: [0.8, -0.25], kneeR: 0.7, legL: [-1, 0.25], kneeL: 1.4 }
const hitSide: Pose = { ...BASE, lean: 0.25, torso: [0.1, 0.6], armR: [-1.45, 0.2, -0.1], elbowR: -0.15, wristR: 1.35, armL: [0.7, 0.2, 0.8], elbowL: -0.9, legR: [0.2, -0.3], kneeR: 1.2, legL: [-0.4, 0.35], kneeL: 0.5 }
const block: Pose = { ...BASE, lean: -0.15, torso: [-0.1, 0.35], head: 0.15, armR: [-1, 0.25, -0.1], elbowR: -0.8, wristR: 0.6, armL: [-1.4, -0.6, 0.1], elbowL: -1.2, legR: [-0.3, -0.25], kneeR: 1.1, legL: [0.4, 0.2], kneeL: 0.9 }
const tuck: Pose = { ...BASE, lean: 0.5, torso: [0.5, 0], head: 0.3, armR: [-1, 0.2, -0.3], elbowR: -1.3, armL: [-1, -0.2, 0.3], elbowL: -1.4, legR: [-1.3, -0.1], kneeR: 1.9, legL: [-1.1, 0.1], kneeL: 1.7 }

const ENDING: [number, Pose][] = [
  [0.47, lock], [0.51, lock], [0.522, thrown], [0.55, tuck], [0.575, thrown], [0.602, aim], [0.82, aim],
  [0.85, charge], [0.9, charge], [0.915, thrown], [1, thrown],
]
const POSES: [number, Pose][][] = [
  [[0, fly], [0.03, windHigh], [0.04, hitHigh], [0.06, fly], [0.11, windLow], [0.12, hitLow],
    [0.14, fly], [0.2, fly], [0.25, guard], [0.285, windHigh], [0.3, hitHigh], [0.325, windLow],
    [0.345, hitLow], [0.37, guard], [0.39, block], [0.415, windLow], [0.435, hitLow],
    [0.455, windHigh], ...ENDING],
  [[0, fly], [0.03, windLow], [0.04, hitLow], [0.06, fly], [0.11, windHigh], [0.12, hitHigh],
    [0.14, fly], [0.2, fly], [0.25, guard], [0.285, windLow], [0.3, hitHigh], [0.325, windHigh],
    [0.345, hitHigh], [0.37, windSide], [0.39, hitSide], [0.415, windHigh], [0.435, hitHigh],
    [0.455, windLow], ...ENDING],
]

// The hips and the torso lead, the arm follows, and the legs swing in last
const DELAY: Record<keyof Pose, number> = {
  lean: -0.002, torso: -0.0035, head: -0.005, armR: -0.0015, elbowR: 0, wristR: 0.0012,
  armL: 0.003, elbowL: 0.0045, legR: 0.003, kneeR: 0.005, legL: 0.0045, kneeL: 0.0065,
}
const PARTS = Object.keys(DELAY) as (keyof Pose)[]
const CURVES = POSES.map((poses) =>
  curve(
    poses.map(([time, pose]) => [time, ...PARTS.flatMap((part) => pose[part])]),
    {
      blows: CLASHES,
      overshoot: 0.35,
      delays: PARTS.flatMap((part) => [BASE[part]].flat().map(() => DELAY[part])),
    },
  ),
)

/** How hard a blow still shakes the body: a short, fading swing */
export const jolt = (time: number) =>
  CLASHES.reduce((sum, blow) => {
    const age = time - blow
    return age > 0 && age < 0.05 ? sum + Math.exp(-age / 0.008) * Math.sin(age / 0.0022) : sum
  }, 0)

export function poseOf(who: number, time: number): Pose {
  const values = CURVES[who](time)
  const pose = {} as Record<string, number | number[]>
  let n = 0
  for (const part of PARTS) {
    const size = BASE[part]
    if (Array.isArray(size)) {
      pose[part] = values.slice(n, n + size.length)
      n += size.length
    } else {
      pose[part] = values[n++]
    }
  }
  const p = pose as unknown as Pose
  // No machine in the air is ever quite still
  const drift = (speed: number, shift: number) => Math.sin(time * speed + shift + who * 2.1)
  const hit = jolt(time)
  p.torso[0] += drift(130, 0) * 0.04 - hit * 0.22
  p.torso[1] += drift(95, 1) * 0.05
  p.head += drift(80, 2) * 0.05 + hit * 0.25
  p.armL[0] += drift(110, 3) * 0.08 + hit * 0.3
  p.armL[2] += drift(90, 1) * 0.05
  p.wristR -= hit * 0.3
  p.legR[0] += drift(85, 4) * 0.1 - hit * 0.2
  p.legL[0] += drift(85, 2.4) * 0.1 - hit * 0.28
  p.kneeR = Math.max(p.kneeR + drift(85, 3) * 0.12 + hit * 0.3, 0.05)
  p.kneeL = Math.max(p.kneeL + drift(85, 1.4) * 0.12 + hit * 0.35, 0.05)
  return p
}

/** Recoil of the rifle right after a shot */
export const kick = (who: number, time: number) =>
  SHOTS.reduce(
    (sum, [fired, by]) =>
      by === who && time >= fired ? sum + Math.exp(-(time - fired) / 0.004) : sum,
    0,
  )
