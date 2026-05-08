import { motion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxBlob() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 140])

  return (
    <motion.div
      style={{ y }}
      className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
      aria-hidden="true"
    />
  )
}