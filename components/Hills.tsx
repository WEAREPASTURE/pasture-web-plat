import { motion } from "framer-motion"

export function Hills() {
  return (
    <div className="absolute inset-x-0 bottom-0 w-full overflow-hidden pointer-events-none">
      <motion.svg
        viewBox="0 0 1440 320"
        className="w-full h-[320px]"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.path
          d="M0,160 C320,200 480,120 720,160 C960,200 1120,120 1440,160 L1440,320 L0,320 Z"
          fill="#a6d189"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        />
        <motion.path
          d="M0,200 C320,240 480,160 720,200 C960,240 1120,160 1440,200 L1440,320 L0,320 Z"
          fill="#8ec16d"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        />
        <motion.path
          d="M0,240 C320,280 480,200 720,240 C960,280 1120,200 1440,240 L1440,320 L0,320 Z"
          fill="#76a958"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        />
      </motion.svg>
    </div>
  )
}