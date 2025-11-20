"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { getProductsByCategory, PRODUCTS } from "../../../services/mockData"
import { ProductCard } from "../../../components/Product/ProductCard"
import { useLanguage } from "../../../context/LanguageContext"

export default function ProductListing() {
  const params = useParams()
  const categoryId = params.categoryId as string
  const { t } = useLanguage()

  const products = useMemo(() => {
    if (!categoryId) return PRODUCTS
    if (categoryId === "winter" || categoryId === "christmas") {
      return PRODUCTS.filter((p) => p.category === "accessories" || p.category === "men") // Mock logic for demo
    }
    return getProductsByCategory(categoryId)
  }, [categoryId])

  const categoryTitleMap: Record<string, string> = {
    women: t.categories.women.title,
    men: t.categories.men.title,
    accessories: t.categories.accessories.title,
    winter: t.categories.winter.title,
    christmas: t.nav.christmas,
  }

  const title = categoryId ? categoryTitleMap[categoryId] || t.home.section_categories : t.home.section_categories
  const intro = t.categoryPage.intro.replace("{category}", title.toLowerCase())
  const itemsLabel = t.categoryPage.itemsLabel.replace("{count}", products.length.toString())

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 container mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif mb-4 capitalize">{title}</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">{intro}</p>
      </div>

      {/* Filters (Visual only for demo) */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
        <div className="flex space-x-6">
          <span className="text-sm uppercase cursor-pointer hover:text-accent">{t.categoryPage.filter} +</span>
          <span className="text-sm uppercase cursor-pointer hover:text-accent">{t.categoryPage.sort} +</span>
        </div>
        <span className="text-sm text-gray-500">{itemsLabel}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
