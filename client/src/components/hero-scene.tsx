import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial, Sparkles, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

function DroneModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.25, 1.8]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
        </mesh>

        {[
          [1.2, 0.15, 1.2],
          [-1.2, 0.15, 1.2],
          [1.2, 0.15, -1.2],
          [-1.2, 0.15, -1.2],
        ].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            <mesh>
              <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
              <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.1, 8]} />
              <meshStandardMaterial color="#0ea5e9" metalness={0.9} roughness={0.1} emissive="#0ea5e9" emissiveIntensity={0.5} />
            </mesh>
            <PropellerDisc position={[0, 0.35, 0]} speed={i % 2 === 0 ? 8 : -8} />
          </group>
        ))}

        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial color="#0a0a14" metalness={0.95} roughness={0.05} />
        </mesh>

        <mesh position={[0, -0.15, 0.35]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={2} transparent opacity={0.8} />
        </mesh>

        {[
          [0.9, -0.2, 0],
          [-0.9, -0.2, 0],
        ].map((pos, i) => (
          <mesh key={`led-${i}`} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={3} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function PropellerDisc({ position, speed }: { position: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[0.35, 0.01, 4, 32]} />
      <meshStandardMaterial color="#0ea5e9" transparent opacity={0.15} emissive="#0ea5e9" emissiveIntensity={0.3} />
    </mesh>
  );
}

function ParticleField() {
  return (
    <Sparkles count={80} scale={12} size={1.5} speed={0.3} color="#0ea5e9" opacity={0.4} />
  );
}

function GridFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
      <planeGeometry args={[30, 30, 30, 30]} />
      <meshStandardMaterial color="#0ea5e9" wireframe transparent opacity={0.04} />
    </mesh>
  );
}

function LoadingSpinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" data-testid="loading-spinner">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-transparent border-t-primary animate-spin" />
        <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-accent animate-spin absolute top-2 left-2" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
      </div>
      <p className="absolute mt-24 text-muted-foreground text-sm tracking-widest uppercase">Loading 3D Scene</p>
    </div>
  );
}

export function HeroScene() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 grid-bg" />

      <div className="absolute inset-0">
        <Suspense fallback={<LoadingSpinner />}>
          <Canvas
            camera={{ position: [4, 2.5, 4], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
            data-testid="canvas-3d"
          >
            <ambientLight intensity={0.15} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
            <pointLight position={[-3, 3, -3]} intensity={0.5} color="#0ea5e9" />
            <pointLight position={[3, -2, 3]} intensity={0.3} color="#f97316" />
            <spotLight position={[0, 8, 0]} angle={0.3} penumbra={0.8} intensity={0.4} color="#0ea5e9" />

            <DroneModel />
            <ParticleField />
            <GridFloor />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 4}
            />

            <Environment preset="night" />
          </Canvas>
        </Suspense>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-16 lg:px-24 max-w-3xl pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pointer-events-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">AeroMake 3D</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            <span className="text-foreground">Build Your</span>
            <br />
            <span className="text-glow-blue text-primary">Imagination</span>
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-lg mb-10 leading-relaxed">
            Premium RC components, racing drones, custom 3D printing services, and micro electronics for engineers and hobbyists.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-primary text-primary-foreground border border-primary-border gap-2 text-base px-8"
              data-testid="button-shop-now"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="gap-2 text-base"
              data-testid="button-3d-services"
            >
              3D Services
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground"
        data-testid="button-scroll-down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.button>
    </section>
  );
}
