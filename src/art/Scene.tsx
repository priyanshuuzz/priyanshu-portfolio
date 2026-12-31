import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MultiplyBlending, type Points, WebGLRenderer, Scene as ThreeScene, Color, SphereGeometry,
  MeshLambertMaterial, Mesh, Object3D, Group, BufferGeometry, BufferAttribute, DynamicDrawUsage,
  LineBasicMaterial, AdditiveBlending, LineSegments, PerspectiveCamera, AmbientLight, SpotLight, Vector3,
} from "three";
import { sculpture } from "./geometry.mjs";

const vertex = `
  attribute vec3 ink;
  attribute float diameter;
  uniform float density;
  varying vec3 tint;
  void main(){
    tint = ink;
    gl_Position = vec4((modelMatrix * vec4(position,1.)).xy,0.,1.);
    gl_PointSize = max(1.,diameter * density);
  }
`;
const fragment = `
  varying vec3 tint;
  void main(){
    float strength = clamp((1. - length(gl_PointCoord * 2. - 1.)) * 1.9, 0., 1.);
    gl_FragColor = vec4(exp(-1.3 * strength * tint),1.);
  }
`;

function Knot({ form }: {form:number}) {
  const ref = useRef<Points>(null);
  const data = useMemo(() => sculpture(form), [form]);
  const uniforms = useMemo(() => ({ density: { value: 1 } }), []);
  useFrame(({ clock, gl, pointer }) => {
    const time = clock.elapsedTime;
    uniforms.density.value = gl.domElement.width / 625;
    const r = ref.current.rotation;
    r.x += (.17 * Math.sin(time * .44) + pointer.y * .3 - r.x) * .05;
    r.y += (.23 * Math.sin(time * .28) + pointer.x * .35 - r.y) * .05;
    r.z = .075 * Math.sin(time * .32);
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions,3]} />
        <bufferAttribute attach="attributes-ink" args={[data.colors,3]} />
        <bufferAttribute attach="attributes-diameter" args={[data.sizes,1]} />
      </bufferGeometry>
      <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}
        blending={MultiplyBlending} transparent depthTest={false} depthWrite={false} />
    </points>
  );
}

type Vanta = { req: number; animationLoop: () => void; renderer: WebGLRenderer; destroy: () => void };

function Network({ paused }: {paused:boolean}) {
  const node = useRef<HTMLDivElement>(null);
  const [effect, setEffect] = useState<Vanta>();
  const [failed, fail] = useState(false);
  useEffect(() => {
    let stopped = false;
    let instance: Vanta;
    import("vanta/dist/vanta.net.min").then(net => {
      if (stopped) return;
      instance = net.default({
        el: node.current, THREE: {
          WebGLRenderer, Scene: ThreeScene, Color, SphereGeometry, MeshLambertMaterial, Mesh,
          Object3D, Group, BufferGeometry, BufferAttribute, DynamicDrawUsage, LineBasicMaterial,
          AdditiveBlending, LineSegments, PerspectiveCamera, AmbientLight, SpotLight, Vector3, VertexColors: true,
        },
        color: 0xbe3719, backgroundColor:0xffffff, points: 9, spacing: 13,
        mouseControls: false, touchControls: false, gyroControls: false,
      });
      setEffect(instance);
    }).catch(() => { if (!stopped) fail(true); });
    return () => {
      stopped = true;
      if (!instance) return;
      const renderer = instance.renderer;
      instance.destroy();
      renderer?.dispose();
    };
  }, []);
  useEffect(() => {
    if (!effect) return;
    cancelAnimationFrame(effect.req);
    if (!paused) effect.animationLoop();
  }, [effect, paused]);
  if (failed) throw new Error("Network illustration unavailable");
  return <div ref={node} className="vanta-net" />;
}

export default function Scene({ form, paused, fallback }: { form:number; paused:boolean; fallback: ReactNode }) {
  if (form === 3) return <Network paused={paused} />;
  return (
    <Canvas fallback={fallback} dpr={[1, 2]} frameloop={paused ? "demand" : "always"}
      gl={{antialias:false, alpha:false, powerPreference:"low-power"}}
      onCreated={({ gl }) => gl.setClearColor(0xffffff)}>
      <Knot form={form} />
    </Canvas>
  );
}
