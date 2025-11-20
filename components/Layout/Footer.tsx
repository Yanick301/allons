"use client"

import type React from "react"
import Link from "next/link"
import { useLanguage } from "../../context/LanguageContext"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export const Footer: React.FC = () => {
  const { t } = useLanguage()
  const footer = t.footer

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 tracking-widest">EZCENTIALS</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{footer.description}</p>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 uppercase tracking-wider text-accent">{footer.shop}</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">
                <Link href="/category/men">{t.nav.men}</Link>
              </li>
              <li className="hover:text-white cursor-pointer">
                <Link href="/category/women">{t.nav.women}</Link>
              </li>
              <li className="hover:text-white cursor-pointer">
                <Link href="/category/accessories">{t.nav.accessories}</Link>
              </li>
              <li className="hover:text-white cursor-pointer">
                <Link href="/category/winter">{t.nav.winter}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 uppercase tracking-wider text-accent">{footer.company}</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer">{t.nav.about}</li>
              <li className="hover:text-white cursor-pointer">{t.nav.contact}</li>
              <li className="hover:text-white cursor-pointer">{footer.careers}</li>
              <li className="hover:text-white cursor-pointer">{footer.press}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 uppercase tracking-wider text-accent">{footer.follow}</h4>
            <div className="flex space-x-4 text-gray-400 mb-6">
              <Instagram className="hover:text-white cursor-pointer" />
              <Facebook className="hover:text-white cursor-pointer" />
              <Twitter className="hover:text-white cursor-pointer" />
              <Youtube className="hover:text-white cursor-pointer" />
            </div>
            <div className="mt-4">
              <p className="text-xs text-gray-500">{footer.newsletter}</p>
              <div className="flex mt-2 border-b border-gray-700">
                <input
                  type="email"
                  placeholder={footer.placeholder}
                  className="bg-transparent w-full py-2 outline-none text-sm"
                />
                <button className="text-accent text-sm uppercase font-bold">{footer.submit}</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>&copy; 2025 EZCENTIALS. {footer.rights}</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span>{footer.privacy}</span>
            <span>{footer.terms}</span>
            <span>{footer.shipping}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
