import { useEffect, useRef, type CSSProperties } from "react";

const BASE_TILT = { x: 10, y: -14 };

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Lightweight CSS-3D "developer orbit": a reflective core, three orbital rings and floating
 * glass panels. Transform/opacity only, paused off-screen, pointer tilt on fine pointers only.
 */
export function HeroOrbit() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const io = new IntersectionObserver(([e]) => {
      scene.setAttribute("data-paused", e?.isIntersecting ? "false" : "true");
    });
    io.observe(scene);

    let frame = 0;
    const setTilt = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--tilt-x", String(x));
        stage.style.setProperty("--tilt-y", String(y));
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      setTilt(BASE_TILT.x - dy * 18, BASE_TILT.y + dx * 26);
    };
    const onLeave = () => setTilt(BASE_TILT.x, BASE_TILT.y);

    if (fine && !reduce) {
      scene.addEventListener("pointermove", onMove);
      scene.addEventListener("pointerleave", onLeave);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="orbit-scene relative mx-auto aspect-square w-full max-w-[34rem]"
      role="img"
      aria-label="Animated 3D orbit with a glowing core, orbital rings and a code panel describing Lakshmikanth as a CSE student"
    >
      <div
        ref={stageRef}
        className="orbit-stage"
        style={{ "--tilt-x": BASE_TILT.x, "--tilt-y": BASE_TILT.y } as Vars}
      >
        <div aria-hidden className="absolute inset-[2%] rounded-full border border-dashed border-silver/10" />
        <div className="orbit-halo" aria-hidden />

        <div
          className="orbit-ring"
          aria-hidden
          style={{ "--inset": "6%", "--rx": "74deg", "--ry": "0deg" } as Vars}
        >
          <div className="orbit-track" style={{ "--speed": "22s" } as Vars}>
            <span className="orbit-node" />
          </div>
        </div>
        <div
          className="orbit-ring"
          aria-hidden
          style={
            {
              "--inset": "14%",
              "--rx": "72deg",
              "--ry": "58deg",
              "--ring-color": "oklch(0.668 0.175 268 / 0.45)",
            } as Vars
          }
        >
          <div className="orbit-track" style={{ "--speed": "15s", "--dir": "reverse" } as Vars}>
            <span className="orbit-node" style={{ "--node-color": "var(--electric)" } as Vars} />
          </div>
        </div>
        <div
          className="orbit-ring"
          aria-hidden
          style={
            {
              "--inset": "0%",
              "--rx": "80deg",
              "--ry": "-52deg",
              "--ring-color": "oklch(0.838 0.014 262 / 0.2)",
            } as Vars
          }
        >
          <div className="orbit-track" style={{ "--speed": "32s" } as Vars}>
            <span className="orbit-node" style={{ "--node-color": "var(--silver)" } as Vars} />
          </div>
        </div>

        <div className="orbit-core" aria-hidden />

        {/* Floating language chips */}
        {[
          { label: "Python", pos: "left-[4%] top-[12%]", z: 90, delay: "0s" },
          { label: "Java", pos: "right-[6%] top-[8%]", z: 60, delay: "-2s" },
          { label: "MySQL", pos: "right-[0%] top-[46%]", z: 120, delay: "-4s" },
          { label: "HTML · CSS", pos: "right-[10%] bottom-[8%]", z: 70, delay: "-1s" },
        ].map((c) => (
          <div
            key={c.label}
            aria-hidden
            className={`absolute ${c.pos}`}
            style={{ transform: `translateZ(${c.z}px)` }}
          >
            <div className="orbit-float" style={{ "--bob-delay": c.delay } as Vars}>
              <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.7rem] text-silver sm:text-xs">
                <span className="size-1.5 rounded-full bg-gold" />
                {c.label}
              </span>
            </div>
          </div>
        ))}

        {/* Code panel */}
        <div
          aria-hidden
          className="absolute bottom-[4%] left-[4%] w-[62%] min-w-[12.5rem]"
          style={{ transform: "translateZ(100px)" }}
        >
          <div className="orbit-float" style={{ "--bob": "9s", "--bob-delay": "-3s" } as Vars}>
            <div className="glass-strong overflow-hidden rounded-2xl">
              <div className="flex items-center gap-1.5 border-b border-glass-border px-3 py-2">
                <span className="size-2 rounded-full bg-gold/80" />
                <span className="size-2 rounded-full bg-electric/80" />
                <span className="size-2 rounded-full bg-silver/40" />
                <span className="ml-2 font-mono text-[0.65rem] text-muted-foreground">student.py</span>
              </div>
              <pre className="px-3 py-3 font-mono text-[0.62rem] leading-relaxed text-silver sm:text-[0.72rem]">
                <span className="text-electric">class</span> <span className="text-gold">Student</span>:{"\n"}
                {"  "}name = <span className="text-gold-soft">"Lakshmikanth"</span>{"\n"}
                {"  "}branch = <span className="text-gold-soft">"CSE"</span>{"\n"}
                {"  "}batch = <span className="text-gold-soft">"2025–2029"</span>{"\n"}
                {"  "}status = <span className="text-gold-soft">"learning"</span>
                <span className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-gold" />
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
