import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function addBox(parent, size, position, material, rotation = [0, 0, 0], castShadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material)
  mesh.position.set(...position)
  mesh.rotation.set(...rotation)
  mesh.castShadow = castShadow
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

function createHouse(scene, mode) {
  const house = new THREE.Group()
  scene.add(house)
  const wall = new THREE.MeshStandardMaterial({ color: '#c9c5ba', roughness: 0.87 })
  const trim = new THREE.MeshStandardMaterial({ color: '#f3efe5', roughness: 0.65 })
  const roof = new THREE.MeshStandardMaterial({ color: '#242725', roughness: 0.72 })
  const shingle = new THREE.MeshStandardMaterial({ color: '#414440', roughness: 0.88 })
  const glass = new THREE.MeshStandardMaterial({ color: '#526c70', roughness: 0.3, metalness: 0.18 })
  const door = new THREE.MeshStandardMaterial({ color: '#7b5138', roughness: 0.68 })
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(6.8, 6.8, 0.18, 64),
    new THREE.MeshStandardMaterial({ color: '#293029', roughness: 1 }),
  )
  ground.position.y = -0.1
  ground.receiveShadow = true
  house.add(ground)

  addBox(house, [4.7, 2.25, 4.1], [0, 1.08, 0], wall)
  addBox(house, [0.92, 1.38, 2.17], [0.35, 0.7, 2.13], door)
  addBox(house, [0.11, 0.11, 0.07], [0.7, 0.67, 3.25], trim, [0, 0, 0], false)
  for (const x of [-1.36, 1.12]) {
    addBox(house, [0.96, 0.76, 0.11], [x, 1.48, 2.12], trim, [0, 0, 0], false)
    addBox(house, [0.81, 0.61, 0.08], [x, 1.48, 2.2], glass, [0, 0, 0], false)
    addBox(house, [0.05, 0.61, 0.03], [x, 1.48, 2.25], trim, [0, 0, 0], false)
    addBox(house, [0.81, 0.05, 0.03], [x, 1.48, 2.25], trim, [0, 0, 0], false)
  }

  const gable = new THREE.BufferGeometry()
  gable.setAttribute('position', new THREE.Float32BufferAttribute([
    -2.35, 2.19, -2.05, 2.35, 2.19, -2.05, 0, 3.45, -2.05,
    -2.35, 2.19, 2.05, 2.35, 2.19, 2.05, 0, 3.45, 2.05,
  ], 3))
  gable.setIndex([0, 2, 1, 3, 4, 5])
  gable.computeVertexNormals()
  const gableMesh = new THREE.Mesh(gable, wall)
  gableMesh.castShadow = true
  house.add(gableMesh)

  const slope = Math.atan(1.26 / 2.35)
  addBox(house, [2.77, 0.15, 4.55], [-1.17, 2.84, 0], roof, [0, 0, slope])
  addBox(house, [2.77, 0.15, 4.55], [1.17, 2.84, 0], roof, [0, 0, -slope])
  for (const side of [-1, 1]) {
    for (let row = 0; row < 6; row += 1) {
      const x = side * (0.24 + row * 0.39)
      const y = 3.33 - Math.abs(x) * (1.26 / 2.35)
      for (let col = 0; col < 10; col += 1) {
        const z = -1.91 + col * 0.42
        const color = (row + col) % 3 === 0 ? '#50524c' : '#383b37'
        const tile = addBox(house, [0.37, 0.035, 0.36], [x, y, z], shingle, [0, 0, side * slope], false)
        tile.material = shingle
        if ((row + col) % 4 === 0) tile.material = new THREE.MeshStandardMaterial({ color, roughness: 0.9 })
      }
    }
  }
  const accentRoof = mode === 'shingle' ? '#d9ad67' : '#d9ad67'
  const highlight = new THREE.MeshStandardMaterial({
    color: accentRoof,
    emissive: accentRoof,
    emissiveIntensity: mode === 'wear' ? 0.58 : 0.28,
    transparent: true,
    opacity: mode === 'none' ? 0 : mode === 'missing' ? 0.55 : 0.28,
    roughness: 0.45,
  })
  addBox(house, [1.04, 0.045, 0.9], [0.79, 2.91, -0.73], highlight, [0, 0, -slope], false)

  const chimney = new THREE.MeshStandardMaterial({ color: '#8c796a', roughness: 0.9 })
  addBox(house, [0.5, 1.32, 0.5], [-1.2, 3.45, -1.04], chimney)
  addBox(house, [0.66, 0.12, 0.64], [-1.2, 4.15, -1.04], roof)

  if (mode === 'missing' || mode === 'storm') {
    const damaged = new THREE.MeshStandardMaterial({ color: '#9b7552', roughness: 0.96 })
    addBox(house, [0.56, 0.045, 0.46], [0.25, 3.13, 0.18], damaged, [0, 0, -slope], false)
    addBox(house, [0.46, 0.045, 0.42], [0.72, 2.93, 0.17], damaged, [0, 0, -slope], false)
  }

  const treeMat = new THREE.MeshStandardMaterial({ color: '#28372d', roughness: 1 })
  for (const [x, z, scale] of [[-3.45, 0.2, 1.3], [3.35, -0.6, 1.05], [3.7, 1, 0.8]]) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 1.05, 8), door)
    trunk.position.set(x, 0.45, z)
    house.add(trunk)
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.76 * scale, 2.2 * scale, 9), treeMat)
    canopy.position.set(x, 1.5 * scale, z)
    canopy.castShadow = true
    house.add(canopy)
  }
  return house
}

function createDrone(scene) {
  const drone = new THREE.Group()
  const dark = new THREE.MeshStandardMaterial({ color: '#24282a', metalness: 0.62, roughness: 0.35 })
  const gold = new THREE.MeshStandardMaterial({ color: '#d2a65d', metalness: 0.7, roughness: 0.26 })
  const lens = new THREE.MeshStandardMaterial({ color: '#65bac1', metalness: 0.5, roughness: 0.15, emissive: '#17454d', emissiveIntensity: 0.9 })
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.44), dark)
  core.castShadow = true
  drone.add(core)
  const cameraPod = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), gold)
  cameraPod.position.set(0, -0.19, 0.22)
  drone.add(cameraPod)
  const cameraLens = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), lens)
  cameraLens.position.set(0, -0.2, 0.35)
  drone.add(cameraLens)
  const rotors = []
  for (const x of [-0.66, 0.66]) {
    for (const z of [-0.48, 0.48]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.87, 0.075, 0.075), dark)
      arm.position.set(x / 2, 0, z / 2)
      arm.rotation.y = Math.atan2(z, x)
      drone.add(arm)
      const rotor = new THREE.Group()
      rotor.position.set(x, 0.05, z)
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.035, 24), gold)
      ring.material = new THREE.MeshStandardMaterial({ color: '#474b48', metalness: 0.7, roughness: 0.25 })
      rotor.add(ring)
      const bladeMat = new THREE.MeshStandardMaterial({ color: '#b8b8ad', metalness: 0.55, roughness: 0.24 })
      for (let i = 0; i < 2; i += 1) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.018, 0.065), bladeMat)
        blade.rotation.y = i * Math.PI / 2
        rotor.add(blade)
      }
      rotors.push(rotor)
      drone.add(rotor)
    }
  }
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(0.58, 2.4, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: '#82d1d1', transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }),
  )
  beam.position.y = -1.28
  beam.rotation.x = Math.PI
  drone.add(beam)
  drone.position.set(1.45, 5, -0.15)
  scene.add(drone)
  return { drone, rotors }
}

export default function RoofScene({ mode = 'none', compact = false, interactive = true }) {
  const canvasRef = useRef(null)
  const modeRef = useRef(mode)
  const interactiveRef = useRef(interactive)
  useEffect(() => {
    modeRef.current = mode
  }, [mode])
  useEffect(() => {
    interactiveRef.current = interactive
  }, [interactive])

  useEffect(() => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
    camera.position.set(7.2, 6.1, 10.5)
    camera.lookAt(0, 1.45, 0)
    scene.add(new THREE.HemisphereLight('#dbe4e1', '#34322b', 2.1))
    const key = new THREE.DirectionalLight('#fff0d7', 3.2)
    key.position.set(-5, 9, 7)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    scene.add(key)
    const rim = new THREE.DirectionalLight('#8caeaf', 1.8)
    rim.position.set(4, 6, -6)
    scene.add(rim)

    const rotating = new THREE.Group()
    scene.add(rotating)
    let house = createHouse(rotating, 'none')
    const { drone, rotors } = createDrone(rotating)
    let dragging = false
    let lastX = 0
    let lastY = 0
    let targetX = -0.08
    let targetY = 0.04
    let visible = false
    let frame = 0
    let elapsed = 0
    const onPointerDown = (event) => {
      if (!interactiveRef.current) return
      dragging = true
      lastX = event.clientX
      lastY = event.clientY
      canvas.setPointerCapture(event.pointerId)
      canvas.classList.add('is-dragging')
    }
    const onPointerMove = (event) => {
      if (!dragging) return
      targetY += (event.clientX - lastX) * 0.006
      targetX = THREE.MathUtils.clamp(targetX + (event.clientY - lastY) * 0.004, -0.14, 0.24)
      lastX = event.clientX
      lastY = event.clientY
    }
    const onPointerUp = () => {
      dragging = false
      canvas.classList.remove('is-dragging')
    }
    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(animate)
      if (!visible && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }, { rootMargin: '80px' })
    visibilityObserver.observe(canvas)
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)

    let previousMode = 'none'
    const animate = () => {
      if (!visible) {
        frame = 0
        return
      }
      frame = requestAnimationFrame(animate)
      elapsed += 0.016
      if (modeRef.current !== previousMode) {
        rotating.remove(house)
        house.traverse((object) => {
          if (object.geometry) object.geometry.dispose()
          if (object.material) {
            if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
            else object.material.dispose()
          }
        })
        house = createHouse(rotating, modeRef.current)
        previousMode = modeRef.current
      }
      rotating.rotation.y += (targetY - rotating.rotation.y) * 0.045
      rotating.rotation.x += (targetX - rotating.rotation.x) * 0.045
      drone.position.y = 5 + Math.sin(elapsed * 1.4) * 0.12
      drone.position.x = 1.45 + Math.sin(elapsed * 0.48) * 0.2
      rotors.forEach((rotor, index) => {
        rotor.rotation.y += 0.35 + index * 0.008
      })
      renderer.render(scene, camera)
    }
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
          else object.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`roof-scene${compact ? ' roof-scene--compact' : ''}${interactive ? '' : ' roof-scene--static'}`}
      aria-label="Interactive 3D rendering of a Minnesota home roof and inspection drone"
      role="img"
    />
  )
}
