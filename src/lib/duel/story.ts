import type { Pose } from "./robot"

/* The whole fight as a function of one number, from 0 (two lights far away) to
   1 (after the explosion). Nothing here depends on the clock, so scrolling back
   plays the same fight in reverse. Distances are in meters. */

type Keys = [time: number, ...values: number[]][]

const ease = (x: number) => x * x * (3 - 2 * x)
export const between = (from: number, to: number, time: number) =>
  ease(Math.min(Math.max((time - from) / (to - from), 0), 1))

function at<T>(keys: [number, ...T[]][], time: number) {
  let i = 0
  while (i < keys.length - 2 && time > keys[i + 1][0]) i++
  return [keys[i], keys[i + 1], between(keys[i][0], keys[i + 1][0], time)] as const
}

function track(keys: Keys) {
  return (time: number) => {
    const [a, b, mix] = at<number>(keys, time)
    return a.slice(1).map((value, i) => value + (b[i + 1] - value) * mix)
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
export const placement = track([
  [0, 62, -12.57, 0.5], [0.04, 15, -9.6, -0.2], [0.08, 78, -6.6, -0.5], [0.12, 16, -4, 0.3],
  [0.165, 74, -1.4, 0.3], [0.21, 58, 0, 0.12], [0.255, 38, 0.1, 0.05], [0.285, 31, 0.15, 0.05],
  [0.3, 23.5, 0.15, 0.1], [0.325, 31, -0.1, -0.15], [0.345, 23.5, -0.35, -0.35], [0.37, 32, 0, 0],
  [0.39, 23.5, 0.3, 0.3], [0.415, 32, 0, 0.1], [0.435, 23.5, -0.2, -0.15], [0.455, 29, -0.1, 0],
  [0.47, 24, 0.1, 0], [0.51, 22.5, 0, 0.03], [0.57, 112, 0.1, 0.08], [0.62, 92, 0.2, 0.05],
  [0.7, 96, -0.25, -0.15], [0.76, 88, 0.1, 0.16], [0.83, 100, 0, 0], [0.9, 100, 0, 0],
  [0.94, 190, 0, 0.06], [1, 270, 0, 0.1],
])

/** Sidesteps of each robot: up and across the line of fire */
const DODGES = [
  track([
    [0.6, 0, 0], [0.64, 0, 0], [0.655, 12, -6], [0.672, 0, 0], [0.7, -2, 3], [0.735, 0, 0],
    [0.752, -12, 8], [0.77, 6, 0], [0.79, 9, -9], [0.805, -8, -4], [0.83, 0, 0],
  ]),
  track([
    [0.6, 0, 0], [0.615, 0, 0], [0.632, -11, -6], [0.66, 0, 0], [0.678, 10, 9], [0.705, 0, 0],
    [0.718, -12, 5], [0.735, -4, -11], [0.755, 2, 0], [0.772, 12, -4], [0.8, 0, 3],
    [0.815, -9, 8], [0.84, 0, 0],
  ]),
]
export const dodge = (who: number, time: number) => DODGES[who](time)

/** Extra spin: backward flip and roll */
const SPINS = [
  track([[0.51, 0, 0], [0.56, -0.9, 0.5], [0.6, 0, 0], [0.64, 0, 0], [0.66, 0, 0.9], [0.68, 0, 0],
    [0.74, 0, 0], [0.752, 0, -1], [0.8, 0, 0.5], [0.83, 0, 0], [0.9, 0, 0], [1, -3.4, 1.4]]),
  track([[0.51, 0, 0], [0.575, -6.28, 0], [0.62, -6.28, 0], [0.632, -6.28, -0.9], [0.66, -6.28, 0],
    [0.68, -6.28, 0.8], [0.7, -6.28, 0], [0.718, -6.28, -1], [0.75, -6.28, 0], [0.772, -6.28, 0.9],
    [0.83, -6.28, 0], [0.9, -6.28, 0], [1, -10, -1.2]]),
]
export const spin = (who: number, time: number) => SPINS[who](time)

/** Camera: distance, turn, tilt, then where the robots sit on the screen */
export const camera = track([
  [0, 470, -0.19, -0.12, 0.32, 0.4], [0.1, 380, -0.14, -0.1, 0.26, 0.26], [0.19, 150, 0.1, 0.02, 0.1, 0.08],
  [0.255, 58, 0.32, 0.1, 0, 0], [0.3, 43, 0.2, 0.12, 0, 0], [0.345, 39, -0.35, -0.06, 0, 0],
  [0.39, 42, 0.35, 0.22, 0, 0], [0.435, 38, -0.3, 0.05, 0, 0], [0.47, 34, -0.1, 0, 0, 0],
  [0.51, 28, 0.12, 0.02, 0, 0], [0.57, 118, 0.25, 0.1, 0, 0], [0.62, 96, 0.38, 0.08, 0, 0],
  [0.7, 102, -0.4, 0.13, 0, 0], [0.78, 94, 0.35, 0.04, 0, 0], [0.85, 100, 0.05, 0.02, 0, 0],
  [0.9, 125, 0, 0.02, 0, 0], [0.94, 320, -0.1, 0, 0.1, 0.1], [1, 480, -0.19, -0.06, 0.24, 0.3],
])

/** How much daylight there is */
export const daylight = track([[0, 0.2], [0.25, 0.1], [0.89, 0.08], [0.93, 0.75], [1, 0.5]])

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

const ENDING: [number, Pose][] = [
  [0.47, lock], [0.51, lock], [0.528, thrown], [0.565, thrown], [0.6, aim], [0.82, aim],
  [0.85, charge], [0.9, charge], [0.915, thrown], [1, thrown],
]
const POSES: [number, Pose][][] = [
  [[0, fly], [0.03, windHigh], [0.04, hitHigh], [0.06, fly], [0.11, windLow], [0.12, hitLow],
    [0.14, fly], [0.2, fly], [0.25, guard], [0.285, windHigh], [0.3, hitHigh], [0.325, windLow],
    [0.345, hitLow], [0.37, windHigh], [0.39, hitHigh], [0.415, windLow], [0.435, hitLow],
    [0.455, windHigh], ...ENDING],
  [[0, fly], [0.03, windLow], [0.04, hitLow], [0.06, fly], [0.11, windHigh], [0.12, hitHigh],
    [0.14, fly], [0.2, fly], [0.25, guard], [0.285, windLow], [0.3, hitHigh], [0.325, windHigh],
    [0.345, hitHigh], [0.37, windLow], [0.39, hitLow], [0.415, windHigh], [0.435, hitHigh],
    [0.455, windLow], ...ENDING],
]

export function poseOf(who: number, time: number): Pose {
  const [a, b, mix] = at<Pose>(POSES[who], time)
  const from = a[1] as Pose
  const to = b[1] as Pose
  const pose = {} as Record<string, number | number[]>
  for (const key of Object.keys(from) as (keyof Pose)[]) {
    const start = from[key]
    const end = to[key]
    pose[key] = Array.isArray(start)
      ? start.map((value, i) => value + ((end as number[])[i] - value) * mix)
      : start + ((end as number) - start) * mix
  }
  return pose as unknown as Pose
}

/** Recoil of the rifle right after a shot */
export const kick = (who: number, time: number) =>
  SHOTS.reduce(
    (sum, [fired, by]) =>
      by === who && time >= fired ? sum + Math.exp(-(time - fired) / 0.004) : sum,
    0,
  )
