"use client"

import { motion } from "framer-motion"
import { Mic, MessageSquare, Target } from "lucide-react"
import { staggerContainer } from "@/lib/motion/variants"
import { ProductCard, type ProductCardProps } from "./ProductCard"

// ── Data ─────────────────────────────────────────────────────

const products: Omit<ProductCardProps, "index">[] = [
    {
        title: "Evo Coach",
        description: "AI voice practice that adapts to you.",
        icon: Mic,
        badge: "LIVE",
        badgeColor: "bg-red-500",
        subtitle: "Next: 3 min scenario",
        cta: "Start Session",
        progress: { current: 3, total: 8 },
        locked: false,
    },
    {
        title: "Evo Chat",
        description: "Fast roleplay drills for real situations.",
        icon: MessageSquare,
        badge: "NEW",
        badgeColor: "bg-[var(--accent)]",
        subtitle: "Draft a response to a tough stakeholder...",
        cta: "Start Session",
        progress: { current: 3, total: 8 },
        locked: false,
    },
    {
        title: "IDP Coach",
        description: "Personalized development plan tracking.",
        icon: Target,
        badge: "LOCKED",
        badgeColor: "bg-[var(--text-muted)]",
        subtitle: "",
        cta: "",
        progress: { current: 3, total: 8 },
        locked: true,
    },
]

// ── Component ────────────────────────────────────────────────

export function ProductCards() {
    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            {products.map((product, i) => (
                <ProductCard key={product.title} {...product} index={i} />
            ))}
        </motion.div>
    )
}
