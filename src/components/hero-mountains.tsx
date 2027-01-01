"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { createTerrain, PHOTO } from "@/lib/mountain-terrain"

// How far the camera has moved when the hero leaves the screen, in the units
// of mountain-terrain.ts
const RISE = 0.5
const FORWARD = 0.9
// Drawing time grows with the number of pixels
const MAX_PIXELS_WIDE = 1440

const VERTEX = `#version 300 es
in vec3 point;
in vec2 source;
uniform vec3 camera;
out vec3 photo;
const vec2 SIZE = vec2(${PHOTO.width}.0, ${PHOTO.height}.0);
const vec2 CENTER = vec2(${PHOTO.width / 2}, ${PHOTO.horizon}.0);
const float FOCAL = ${PHOTO.focal}.0;
void main() {
  float distance = point.z;
  // Divided again per pixel, so the photo is exact while the camera is at rest
  photo = vec3(source * distance, distance);
  vec3 place = vec3((point.xy * SIZE - CENTER) / FOCAL * distance, distance);
  // Down is positive in the photo, so rising moves the land down
  place += vec3(0.0, camera.y, -camera.z);
  vec2 screen = (CENTER * place.z + place.xy * FOCAL) / SIZE;
  float near = 0.2;
  float far = 400.0;
  gl_Position = vec4(
    screen.x * 2.0 - place.z,
    place.z - screen.y * 2.0,
    ((far + near) * place.z - 2.0 * far * near) / (far - near),
    place.z
  );
}`

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 photo;
uniform sampler2D image;
out vec4 color;
void main() {
  color = vec4(texture(image, photo.xy / photo.z).rgb, 1.0);
}`

function createScene(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, code] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const { vertices, indices } = createTerrain()
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  const point = gl.getAttribLocation(program, "point")
  gl.enableVertexAttribArray(point)
  gl.vertexAttribPointer(point, 3, gl.FLOAT, false, 20, 0)
  const source = gl.getAttribLocation(program, "source")
  gl.enableVertexAttribArray(source)
  gl.vertexAttribPointer(source, 2, gl.FLOAT, false, 20, 12)

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.enable(gl.DEPTH_TEST)
  const camera = gl.getUniformLocation(program, "camera")

  const loadPhoto = () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
    gl.generateMipmap(gl.TEXTURE_2D)
  }
  loadPhoto()

  return {
    loadPhoto,
    resize() {
      const width = Math.min(
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
        MAX_PIXELS_WIDE,
      )
      canvas.width = width
      canvas.height = Math.round((width * PHOTO.height) / PHOTO.width)
      gl.viewport(0, 0, canvas.width, canvas.height)
    },
    draw(progress: number) {
      gl.uniform3f(camera, 0, RISE * progress, FORWARD * progress)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0)
    },
    clear: () => gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT),
  }
}

/** The photo, and the same photo as terrain once the page is scrolled. */
export function HeroMountains() {
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const image = imageRef.current
    const canvas = canvasRef.current
    const hero = canvas?.closest<HTMLElement>(".hero")
    const track = hero?.parentElement
    if (!image || !canvas || !hero || !track) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Weak devices and visitors who save data keep the photo
    const { deviceMemory = 8, connection } = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }
    if (deviceMemory < 4 || connection?.saveData) return

    let scene: ReturnType<typeof createScene> = null
    let frame = 0
    let shown = 0

    const render = () => {
      frame = 0
      if (!scene) return
      // The hero holds still for the extra height of its track, then scrolls away
      const held = track.offsetHeight - hero.offsetHeight
      const distance = held + hero.offsetHeight * 0.6
      const target = Math.min(Math.max(scrollY / distance, 0), 1)
      // Evens out the steps of a mouse wheel, then stops
      shown = Math.abs(target - shown) < 0.0005 ? target : shown + (target - shown) * 0.18

      // At rest the photo itself is shown, which is sharper
      canvas.style.visibility = shown > 0 ? "visible" : "hidden"
      if (shown > 0) {
        scene.clear()
        scene.draw(shown)
      }
      if (shown !== target) request()
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const handleResize = () => {
      scene?.resize()
      request()
    }
    const handleImage = () => {
      if (scene) {
        scene.loadPhoto()
      } else {
        scene = createScene(canvas, image)
        scene?.resize()
      }
      request()
    }
    const handleLost = () => {
      scene = null
      canvas.style.visibility = "hidden"
    }

    if (image.complete && image.naturalWidth > 0) handleImage()
    image.addEventListener("load", handleImage)
    canvas.addEventListener("webglcontextlost", handleLost)
    addEventListener("scroll", request, { passive: true })
    addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(frame)
      image.removeEventListener("load", handleImage)
      canvas.removeEventListener("webglcontextlost", handleLost)
      removeEventListener("scroll", request)
      removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <>
      <Image
        ref={imageRef}
        src="/images/bromo-sunrise.jpg"
        alt="Sunrise over Mount Bromo and Mount Semeru in East Java, seen from the air"
        width={2880}
        height={2303}
        preload
        sizes="max(100vw, 1180px)"
        className="hero-photo"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        width={PHOTO.width}
        height={PHOTO.height}
        className="hero-photo invisible"
      />
    </>
  )
}
