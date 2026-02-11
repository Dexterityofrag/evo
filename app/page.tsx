"use client"

import { motion } from "framer-motion"
import { HeroCard } from "@/components/dashboard/hero-card"
import { ProductCards } from "@/components/dashboard/product-cards"
import { ResourcesRow } from "@/components/dashboard/ResourcesRow"
import { pageStagger, fadeUp } from "@/lib/motion/variants"

export default function Home() {
  return (
    <motion.div
      className="flex flex-col gap-5"
      variants={pageStagger}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={fadeUp}>
        <HeroCard />
      </motion.div>
      <motion.div variants={fadeUp}>
        <ProductCards />
      </motion.div>
      <motion.div variants={fadeUp}>
        <ResourcesRow />
      </motion.div>
    </motion.div>
  )
}
