import {useState} from 'react'
import {Canvas} from '@react-three/fiber'
import {OrbitControls} from '@react-three/drei'
// import './App.css'

function App() {

  const [isActive, setIsActive] = useState(false);

  return (
    <>
      <h1>3D Viewer</h1>

      <main style={{ width: '100vw', height: '100vh' }}>
        <Canvas> 
          <ambientLight intensity={0.1} />
          <directionalLight color="red" position={[0, 0, 5]} />
          <mesh 
          onPointerOver={() => setIsActive(true)} 
          onPointerOut={() => setIsActive(false)} 
          position={[0, 0, 0]}
          // scale={isActive ? 1.5 : 1}>
          >
            <boxGeometry args={[2, 2, 2]} />
            <meshBasicMaterial color={isActive ? 'hotpink' : 'orange'} />
          </mesh>
          <OrbitControls />
        </Canvas>
      </main>
    </>
  )
}

export default App
