"use client"

import { BRANDS } from "../../services/mockData"
import { useLanguage } from "../../context/LanguageContext"
import { motion } from "framer-motion"

export default function BrandsPage() {
  const { t } = useLanguage()
  const grouped = BRANDS.reduce<Record<string, string[]>>((acc, brand) => {
    const letter = brand[0]?.toUpperCase() ?? "#"
    if (!acc[letter]) acc[letter] = []
    acc[letter].push(brand)
    return acc
  }, {})

  const sortedLetters = Object.keys(grouped).sort()

  return (
    <div className="pt-32 pb-20 container mx-auto px-4 md:px-8 min-h-screen">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground mb-3">{t.brands.subtitle}</p>
        <h1 className="text-4xl md:text-5xl font-serif mb-4">{t.brands.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Die begehrtesten Maisons Europas, kuratiert von EZCENTIALS. Entdecken Sie Heritage-Ikonen und junge Talente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {sortedLetters.map((letter, idx) => (
          <motion.div
            key={letter}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (idx % 6) * 0.05 }}
            className="border border-border/60 p-6"
          >
            <h2 className="text-2xl font-serif mb-4">{letter}</h2>
            <ul className="space-y-2 text-sm tracking-widest uppercase text-muted-foreground/80">
              {grouped[letter].sort().map((brand) => (
                <li key={brand} className="hover:text-foreground transition-colors">
                  {brand}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

