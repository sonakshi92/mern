import './style.css'
import * as THREE from 'three'

//Scene
const scene = new THREE.Scene()

//3D Object - Mesh
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

//Camera
// const sizes = {
//   width: 800,
//   height: 600
// }
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)

camera.position.y = 3
scene.add(camera)

//Renderer
const canvas = document.querySelector('#webgl')
const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.render(scene, camera)