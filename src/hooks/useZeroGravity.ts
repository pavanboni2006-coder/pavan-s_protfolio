"use client";

import { useEffect, useRef, useState } from "react";

interface ZeroGravityOptions {
  bobRange?: number;      // Max distance for random floating bobbing
  bobSpeed?: number;      // Speed multiplier for bobbing
  repelForce?: number;     // Strength of mouse repel force
  repelRadius?: number;    // Activation radius from cursor
  springStrength?: number; // Speed of returning to base
  damping?: number;        // Friction coefficient (0 to 1)
}

export function useZeroGravity(options: ZeroGravityOptions = {}) {
  const {
    bobRange = 15,
    bobSpeed = 1,
    repelForce = 40,
    repelRadius = 250,
    springStrength = 0.05,
    damping = 0.9,
  } = options;

  const elementRef = useRef<HTMLDivElement | null>(null);
  
  // Physics states
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: -1000, y: -1000 });
  
  // We use standard React state to trigger re-renders
  const [style, setStyle] = useState({ x: 0, y: 0 });
  
  // Seed random phase so cards don't float in perfect sync
  const phaseSeed = useRef(Math.random() * 100);

  useEffect(() => {
    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    let time = 0;

    const updatePhysics = () => {
      time += 0.02 * bobSpeed;
      const el = elementRef.current;
      
      if (!el) {
        animationFrameId = requestAnimationFrame(updatePhysics);
        return;
      }

      // 1. Calculate default floating target (bobbing)
      const baseTargetX = Math.sin(time + phaseSeed.current) * bobRange;
      const baseTargetY = Math.cos(time * 0.8 + phaseSeed.current) * bobRange;

      // 2. Find element center in viewport coordinates
      const rect = el.getBoundingClientRect();
      // Add current offsets back to get the 'original' rest position
      const restCenterX = rect.left - posRef.current.x + rect.width / 2;
      const restCenterY = rect.top - posRef.current.y + rect.height / 2;

      // 3. Compute vector from mouse to element center
      const dx = restCenterX - mouseRef.current.x;
      const dy = restCenterY - mouseRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      let targetX = baseTargetX;
      let targetY = baseTargetY;

      // 4. If mouse is within repel radius, add repel offset
      if (distance < repelRadius && distance > 0) {
        const force = (1 - distance / repelRadius) * repelForce;
        // Vector pointing away from mouse
        const angle = Math.atan2(dy, dx);
        targetX += Math.cos(angle) * force;
        targetY += Math.sin(angle) * force;
      }

      // 5. Apply spring force towards targets
      const ax = (targetX - posRef.current.x) * springStrength;
      const ay = (targetY - posRef.current.y) * springStrength;

      // 6. Update velocity and position with friction damping
      velRef.current.x = (velRef.current.x + ax) * damping;
      velRef.current.y = (velRef.current.y + ay) * damping;

      posRef.current.x += velRef.current.x;
      posRef.current.y += velRef.current.y;

      // 7. Update style state
      setStyle({
        x: posRef.current.x,
        y: posRef.current.y,
      });

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    updatePhysics();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [bobRange, bobSpeed, repelForce, repelRadius, springStrength, damping]);

  // Combine into CSS transform
  const transformStyle = {
    transform: `translate3d(${style.x.toFixed(2)}px, ${style.y.toFixed(2)}px, 0px)`,
    transition: "transform 0.05s linear", // subtle smoothness to bridge frames
  };

  return { ref: elementRef, style: transformStyle };
}
