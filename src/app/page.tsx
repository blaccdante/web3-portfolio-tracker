'use client'

import { Header } from '@/components/Header'
import { PortfolioOverview } from '@/components/portfolio/PortfolioOverview'
import { usePortfolio } from '@/hooks/usePortfolio'
import { Wallet, TrendingUp, BarChart3, Loader2 } from 'lucide-react'

export default function Dashboard() {
  const { portfolio, isLoading, error, lastUpdated, refreshPortfolio, isConnected } = usePortfolio()

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-card border border-border rounded-lg p-8 max-w-md">
              <Wallet className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Connect Your Wallet
              </h2>
              <p className="text-muted-foreground mb-6">
                Connect your Web3 wallet to start tracking your cryptocurrency portfolio across multiple blockchains.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
                  <TrendingUp className="h-8 w-8 text-green-500 mb-2" />
                  <span className="text-sm text-foreground">Real-time Tracking</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-secondary rounded-lg">
                  <BarChart3 className="h-8 w-8 text-blue-500 mb-2" />
                  <span className="text-sm text-foreground">Multi-chain Support</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-card border border-border rounded-lg p-8 max-w-md">
              <div className="text-red-500 mb-4">
                <BarChart3 className="h-16 w-16 mx-auto" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Error Loading Portfolio
              </h2>
              <p className="text-muted-foreground mb-6">{error}</p>
              <button
                onClick={refreshPortfolio}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (isLoading || !portfolio) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Portfolio Dashboard</h1>
            <p className="text-muted-foreground">
              Loading your cryptocurrency portfolio...
            </p>
          </div>
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Fetching portfolio data...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Portfolio Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your cryptocurrency portfolio.
          </p>
        </div>

        <PortfolioOverview 
          portfolio={portfolio}
          onRefresh={refreshPortfolio}
          isLoading={isLoading}
          lastUpdated={lastUpdated}
        />
      </main>
    </div>
  )
}
