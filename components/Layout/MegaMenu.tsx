"use client"

import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

interface MenuItem {
  title: string
  description: string
  accent: string
  cta: string
  href: string
  image: string
}

interface MegaMenuProps {
  isOpen: boolean
  onClose: () => void
  items: MenuItem[]
}

export const MegaMenu = ({ isOpen, onClose, items }: MegaMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95]"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative mx-auto mt-32 max-w-6xl bg-background/95 text-foreground border border-border shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3">
              {items.map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col border-b md:border-b-0 md:border-r border-border/60 overflow-hidden"
                  onClick={onClose}
                >
                  <div className="relative h-56">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-white/80">
                      {item.accent}
                    </span>
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-serif mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center text-xs tracking-[0.3em] uppercase text-foreground/70 group-hover:text-foreground transition-colors">
                      {item.cta}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

