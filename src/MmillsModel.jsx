import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, MeshTransmissionMaterial, PerformanceMonitor, Environment, Lightformer } from '@react-three/drei'
import { easing } from 'maath'
import './index.css'
import { prefersReducedMotion } from './util'

//Matt Mills intro screen. Uses threeJS to load an object.

export default function Scene(props) {
  const { color } = props;
  const [res, setRes] = useState(512);
  const [samples, setSamples] = useState(8)
  const [perfSucks, degrade] = useState(false)

  const [reducedMotion] = useState(prefersReducedMotion)

  const raiseQuality = () => {
    setRes((r) => Math.min(r * 2, 1024))
    setSamples((s) => Math.min(s * 2, 16))
  }
  const lowerQuality = () => {
    setRes((r) => Math.max(r / 2, 64))
    setSamples((s) => Math.max(s / 2, 2))
    degrade(true)
  }
  return (
    <Canvas camera={{ position: [0, 3, 100], fov: 15 }}>
      <PerformanceMonitor onIncline={raiseQuality} onDecline={lowerQuality}>
        <group position={[0, 0, 0]}>
          <Model reducedMotion={reducedMotion}>
            <MeshTransmissionMaterial color={color} metalness={.8} samples={samples} resolution={res} />
          </Model>
        </group>
        <Env perfSucks={perfSucks} reducedMotion={reducedMotion} color={color} />
      </PerformanceMonitor>
    </Canvas>
  )
}




function Model({ children, color = '#FFFFFF', reducedMotion }) {
  const ref = useRef()
  const { nodes } = useGLTF('/LogoNew.glb');

  useFrame((state, delta) => {
    easing.dampC(ref.current.material.color, color, 1, delta)
    if (reducedMotion) return
    ref.current.rotation.x += 0.0005;
    ref.current.rotation.y += 0.001;
  })
  return (
    <mesh ref={ref} scale={30} geometry={nodes.Curve.geometry} rotation-x={Math.PI * 0.25} rotation-y={Math.PI * 0.25}>
      {children}
    </mesh>
  )
}
function Env({ perfSucks, reducedMotion, color }) {
  const ref = useRef()
  useFrame((state, delta) => {
    if (reducedMotion) {
      state.camera.position.set(0, 1.25, 9)
      state.camera.lookAt(0, 0, 0)
      return
    }
    // Animate the environment as well as the camera
    if (!perfSucks) {
      easing.damp3(ref.current.rotation, [Math.PI / 2, 0, state.clock.elapsedTime / 5 + state.pointer.x], 0.2, delta)
      easing.damp3(state.camera.position, [Math.sin(state.pointer.x / 4) * 9, 1.25 + state.pointer.y, Math.cos(state.pointer.x / 4) * 9], 0.5, delta)
      state.camera.lookAt(0, 0, 0)
    }
  })
  // Runtime environments can be too slow on some systems, better safe than sorry with PerfMon
  return (
    <Environment frames={perfSucks || reducedMotion ? 1 : 30} resolution={30} background blur={1}>
      <color attach="background" args={['#222']} />
      <group ref={ref} rotation-x={reducedMotion ? Math.PI / 2 : 0}>
        <Lightformer intensity={.6} form={"ring"} color={color} position={[-5, 2, -1]} scale={[10, 10, 1]} />
      </group>
    </Environment>
  )
}
