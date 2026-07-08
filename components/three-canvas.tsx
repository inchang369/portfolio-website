'use client'

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.z = 8

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Geometry: Icosahedron Wireframe
    const geometry = new THREE.IcosahedronGeometry(2.2, 1)
    
    // Material
    const material = new THREE.MeshBasicMaterial({
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    // Add points/particles on vertices
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.15,
      transparent: true,
      opacity: 0.85,
    })
    const points = new THREE.Points(geometry, pointsMaterial)
    scene.add(points)

    // Interaction mouse tracking
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      // Normalize mouse coordinates from -1 to 1 relative to container
      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1
    }

    // Capture mouse move on window to track cursor anywhere on screen
    window.addEventListener('mousemove', handleMouseMove)

    // Window Resize handler
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    // Render loop
    let animationFrameId: number

    const tick = () => {
      // Smooth interpolation for mouse movement (inertia)
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      // Base rotation + mouse parallax offset
      mesh.rotation.y += 0.003
      mesh.rotation.x += 0.001
      
      mesh.rotation.y += targetX * 0.008
      mesh.rotation.x -= targetY * 0.008

      points.rotation.y = mesh.rotation.y
      points.rotation.x = mesh.rotation.x

      // Dynamically get the theme's colors
      let colorHex = 0xffb7c5 // Sakura fallback
      if (document.documentElement.classList.contains('dark')) {
        colorHex = 0xfbc7d4 // Glowing Sakura Pink
      } else {
        colorHex = 0xe07a90 // Sakura Rose
      }
      
      material.color.setHex(colorHex)
      pointsMaterial.color.setHex(colorHex)

      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(tick)
    }

    tick()

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      pointsMaterial.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full min-h-[260px] relative cursor-pointer" />
  )
}
