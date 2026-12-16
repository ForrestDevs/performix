import React from 'react'
import { PerformixLogoClear } from '@/components/logo'
import Link from 'next/link'
import { MobileMenu, MobileMenuButton } from './mobile-menu'
import { MobileMenuProvider } from './context'
import { AuthButtons } from './auth-buttons'
import { navigationLinks } from './navigation-links'

export default async function Header() {
  return (
    <MobileMenuProvider>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <PerformixLogoClear />
              </Link>
            </div>
            <div className="-mr-2 -my-2 lg:hidden">
              <MobileMenuButton />
            </div>
            <nav className="hidden lg:flex items-center space-x-8">
              {navigationLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-gray-600 hover:text-[#0891B2] transition-colors"
                >
                  {label}
                </Link>
              ))}
              <AuthButtons />
            </nav>
          </div>
        </div>
        <MobileMenu />
      </header>
    </MobileMenuProvider>
  )
}
