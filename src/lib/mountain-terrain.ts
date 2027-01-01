/**
 * Turns the hero photo into terrain: every point of the photo gets a distance
 * from the camera. Outlines are traced from bromo-sunrise.jpg, in pixels of a
 * 2155 x 1724 copy, and run just outside each ridge so its edge stays whole.
 * Distances use the camera's height above the caldera floor as 1.
 */
export const PHOTO = { width: 2155, height: 1724, horizon: 860, focal: 1690 }

type Outline = [x: number, y: number][]

const SKY = 300

// Front to back
const MOUNTAINS: {
  top: Outline
  base: Outline
  /** Distance to the ridge, and to the foot where the floor does not show it */
  ridge: number
  foot?: number
  /** Where the photo shows it. Beyond that it runs on behind other mountains. */
  seen?: [from: number, to: number]
  /** Where enough of it shows to color the hidden parts from */
  tall?: [from: number, to: number]
}[] = [
  {
    // Mount Batok, the cone in front
    top: [[588, 1203], [606, 1186], [618, 1183], [624, 1177], [630, 1158], [633, 1156], [654, 1154], [660, 1161], [675, 1148], [684, 1147], [687, 1140], [696, 1137], [708, 1137], [723, 1143], [756, 1133], [759, 1131], [765, 1116], [768, 1115], [774, 1101], [819, 1095], [825, 1090], [849, 1092], [858, 1086], [867, 1085], [876, 1078], [885, 1076], [891, 1067], [900, 1063], [924, 1043], [948, 1043], [954, 1022], [957, 1018], [987, 1004], [1002, 1003], [1008, 1007], [1014, 1002], [1089, 1000], [1107, 1005], [1197, 1008], [1245, 1036], [1248, 1043], [1260, 1046], [1320, 1085], [1326, 1078], [1335, 1078], [1347, 1084], [1362, 1083], [1377, 1098], [1407, 1112], [1419, 1126], [1473, 1143], [1488, 1158], [1542, 1164], [1560, 1162], [1566, 1164], [1572, 1173], [1587, 1173], [1593, 1178], [1602, 1179], [1629, 1193], [1635, 1202], [1655, 1209]],
    base: [[588, 1200], [700, 1285], [850, 1305], [1000, 1312], [1150, 1305], [1350, 1280], [1550, 1262], [1655, 1240]],
    ridge: 5.4,
  },
  {
    // Bromo's crater rim
    top: [[450, 1082], [468, 1071], [480, 1071], [483, 1076], [486, 1075], [495, 1067], [501, 1050], [525, 1042], [552, 1026], [561, 1025], [564, 1016], [582, 1017], [627, 1000], [639, 991], [663, 990], [696, 970], [699, 965], [714, 966], [768, 991], [837, 989], [858, 983], [873, 974], [894, 973], [903, 983], [918, 976], [985, 1000], [1010, 1040], [1200, 1100]],
    base: [[450, 1092], [600, 1180], [800, 1190], [1200, 1191]],
    ridge: 7,
    seen: [450, 1000],
    tall: [540, 910],
  },
  {
    // The ridges around the crater
    top: [[100, 1080], [142, 1073], [202, 1051], [253, 1045], [289, 1026], [316, 1019], [340, 1008], [406, 971], [424, 969], [496, 929], [520, 926], [529, 920], [553, 915], [559, 912], [590, 896], [618, 878], [700, 869], [724, 857], [823, 851], [937, 866], [1171, 863], [1333, 883], [1384, 869], [1429, 863], [1474, 863], [1540, 872], [1543, 866], [1564, 852], [1591, 848], [1618, 854], [1651, 870], [1753, 890], [1819, 910], [1870, 903], [1921, 916], [2000, 908], [2070, 906], [2155, 912]],
    base: [[100, 1097], [200, 1115], [400, 1150], [600, 1195], [1060, 1200], [1500, 1160], [1700, 1142], [1900, 1110], [2155, 1098]],
    ridge: 11,
  },
  {
    // The caldera wall on the left
    top: [[0, 835], [33, 825], [66, 828], [90, 821], [114, 821], [144, 814], [183, 815], [198, 808], [216, 808], [255, 812], [285, 821], [306, 820], [327, 828], [354, 828], [480, 846], [582, 846], [640, 848], [700, 854], [720, 863], [760, 888], [1030, 930]],
    base: [[0, 998], [400, 985], [700, 960], [1030, 931]],
    ridge: 15,
    seen: [0, 714],
    tall: [0, 490],
  },
  {
    // Mount Semeru and its neighbors
    top: [[800, 1000], [1030, 868], [1144, 793], [1246, 727], [1312, 722], [1336, 732], [1444, 794], [1474, 794], [1495, 803], [1516, 800], [1573, 777], [1588, 777], [1615, 778], [1642, 785], [1657, 793], [1696, 799], [1735, 799], [1759, 805], [1765, 801], [1780, 801], [1807, 816], [1828, 821], [1846, 833], [1960, 866], [2047, 892], [2110, 915], [2155, 935]],
    base: [[800, 1001], [1030, 1000], [2155, 1000]],
    ridge: 45,
    foot: 40,
    seen: [1050, 2155],
    tall: [1150, 1950],
  },
]

function heightAt(outline: Outline, x: number): number | null {
  for (let i = 1; i < outline.length; i++) {
    const [x0, y0] = outline[i - 1]
    const [x1, y1] = outline[i]
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return null
}

const floorDistance = (y: number) =>
  y <= PHOTO.horizon ? SKY : Math.min(SKY, PHOTO.focal / (y - PHOTO.horizon))

const COLUMN_WIDTH = 7
// How far each layer goes on behind the one in front of it. A rising camera
// uncovers that part. The photo has nothing there, so it is mirrored.
const HIDDEN = 150
// Outlines include a little sky, which must not be mirrored
const MARGIN = 26

/**
 * One grid per mountain, plus the sky and the caldera floor.
 * Vertices are the place in the photo, the distance, then the place to take
 * the color from. Places go from 0 to 1.
 */
export function createTerrain() {
  const vertices: number[] = []
  const indices: number[] = []

  const addLayer = (
    fromX: number,
    toX: number,
    rows: number,
    columnAt: (x: number) => {
      top: number
      /** Where the part that the photo does not show begins */
      edge?: number
      bottom: number
      distance: (y: number) => number
      color: (y: number) => [x: number, y: number]
    },
  ) => {
    const start = vertices.length / 5
    const columns = Math.ceil((toX - fromX) / COLUMN_WIDTH)
    for (let column = 0; column <= columns; column++) {
      const x = fromX + ((toX - fromX) * column) / columns
      const { top, bottom, edge = bottom, distance, color } = columnAt(x)
      const edgeRow = edge < bottom ? Math.round(rows * 0.7) : rows
      for (let row = 0; row <= rows; row++) {
        const y =
          row <= edgeRow
            ? top + ((edge - top) * row) / edgeRow
            : edge + ((bottom - edge) * (row - edgeRow)) / (rows - edgeRow)
        const [colorX, colorY] = color(y)
        vertices.push(
          x / PHOTO.width,
          y / PHOTO.height,
          distance(y),
          colorX / PHOTO.width,
          colorY / PHOTO.height,
        )
        if (column === columns || row === rows) continue
        const a = start + column * (rows + 1) + row
        const b = a + rows + 1
        indices.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }
  }

  /** Where the mountains in front of a layer begin to cover it. */
  const coveredFrom = (x: number, layer: number) =>
    Math.min(
      ...MOUNTAINS.slice(0, layer).map(({ top }) => heightAt(top, x) ?? PHOTO.height),
      PHOTO.height,
    )

  addLayer(0, PHOTO.width, 4, (x) => {
    const edge = coveredFrom(x, MOUNTAINS.length)
    return {
      top: 0,
      edge,
      bottom: edge + HIDDEN,
      distance: () => SKY,
      color: (y) => [x, y <= edge ? y : 2 * edge - y],
    }
  })

  addLayer(0, PHOTO.width, 16, (x) => ({
    top: PHOTO.horizon + 60,
    bottom: PHOTO.height,
    distance: floorDistance,
    color: (y) => [x, y],
  }))

  MOUNTAINS.forEach(({ top, base, ridge, foot: fixedFoot, seen, tall }, layer) => {
    const fromX = Math.max(top[0][0], base[0][0])
    const toX = Math.min(top[top.length - 1][0], base[base.length - 1][0])
    const [seenFrom, seenTo] = seen ?? [fromX, toX]
    const [first, last] = tall ?? [fromX, toX]

    const edgesAt = (x: number) => {
      const topY = heightAt(top, x) ?? 0
      const baseY = Math.max(heightAt(base, x) ?? 0, topY)
      const edge = Math.max(Math.min(baseY, coveredFrom(x, layer)), topY)
      return { topY, baseY, edge }
    }

    addLayer(fromX, toX, 24, (x) => {
      const { topY, baseY, edge } = edgesAt(x)
      const foot = fixedFoot ?? Math.min(floorDistance(baseY), ridge)
      const visible = x >= seenFrom && x <= seenTo
      const donorX = x + 1.5 * (Math.max(first - x, 0) - Math.max(x - last, 0))
      const donor = edgesAt(donorX)
      const donorRoom = donor.edge - donor.topY
      return {
        top: topY,
        edge: Math.min(edge, baseY),
        bottom: edge < baseY ? edge + HIDDEN : baseY,
        // Meets the floor at its base and leans back towards the ridge
        distance: (y) => {
          const climbed = (baseY - Math.min(y, edge)) / Math.max(baseY - topY, 1)
          return foot + (ridge - foot) * climbed
        },
        color: (y) => {
          if (visible && y <= edge) return [x, y]
          const depth = visible ? donorRoom - (y - edge) : MARGIN + y - topY
          const lowest = Math.min(MARGIN, donorRoom)
          return [donorX, donor.topY + Math.min(Math.max(depth, lowest), donorRoom)]
        },
      }
    })
  })

  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}
