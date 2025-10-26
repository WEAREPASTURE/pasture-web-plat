"use client"

import type React from "react"
import { motion } from "framer-motion"

interface CloudProps {
  delay?: number
  duration?: number
  scale?: number
  yOffset?: string
  opacity?: number
  direction?: "ltr" | "rtl"
}

export const Cloud: React.FC<CloudProps> = ({ 
  delay = 0, 
  duration = 30, 
  scale = 1, 
  yOffset = "0%", 
  opacity = 0.8,
  direction = "ltr"
}) => (
  <motion.div
    className="absolute pointer-events-none"
    initial={{ 
      x: direction === "ltr" ? "100vw" : "-100vw"
    }}
    animate={{ 
      x: direction === "ltr" ? "-100vw" : "100vw"
    }}
    transition={{
      duration,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "loop",
      delay,
      ease: "linear",
    }}
    style={{
      scale,
      opacity,
      zIndex: 1,
      width: "120px",
      height: "80px",
      top: yOffset,
    }}
  >
    <svg width="100%" height="100%" viewBox="0 0 120 80" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,0 Q90,0 90,40 Q120,40 120,60 Q120,80 90,80 L30,80 Q0,80 0,60 Q0,40 30,40 Q30,0 60,0" />
    </svg>
  </motion.div>
)