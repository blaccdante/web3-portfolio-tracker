'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Wallet, TrendingUp } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <Wallet className="h-6 w-6 text-primary" />
            <TrendingUp className="h-6 w-6 text-green-500" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Web3 Portfolio</h1>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a 
            href="/" 
            className="text-foreground hover:text-primary transition-colors"
          >
            Dashboard
          </a>
          <a 
            href="/portfolio" 
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Portfolio
          </a>
          <a 
            href="/transactions" 
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Transactions
          </a>
          <a 
            href="/analytics" 
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Analytics
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <ConnectButton />
        </div>
      </div>
    </header>
  )
}
