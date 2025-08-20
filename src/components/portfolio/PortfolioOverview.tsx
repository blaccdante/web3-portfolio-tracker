'use client'

import { Portfolio } from '@/types/portfolio'
import { formatCurrency, formatPercentage, formatTimeAgo } from '@/utils/format'
import { getPortfolioByChain } from '@/lib/api'
import { TokenCard } from './TokenCard'
import { TrendingUp, TrendingDown, Minus, RefreshCw, Clock } from 'lucide-react'

interface PortfolioOverviewProps {
  portfolio: Portfolio
  onRefresh: () => void
  isLoading: boolean
  lastUpdated?: Date | null
}

export function PortfolioOverview({ 
  portfolio, 
  onRefresh, 
  isLoading, 
  lastUpdated 
}: PortfolioOverviewProps) {
  const changeColor = portfolio.totalChangePercent24h > 0 ? 'text-green-500' :
    portfolio.totalChangePercent24h < 0 ? 'text-red-500' : 'text-muted-foreground'

  const ChangeIcon = portfolio.totalChangePercent24h > 0 ? TrendingUp :
    portfolio.totalChangePercent24h < 0 ? TrendingDown : Minus

  const chainBreakdown = getPortfolioByChain(portfolio)
  const topTokens = portfolio.tokens
    .sort((a, b) => (b.value || 0) - (a.value || 0))
    .slice(0, 10)

  return (
    <div className="space-y-6">
      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Portfolio Value</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {formatCurrency(portfolio.totalValue)}
              </p>
              <div className="flex items-center space-x-1 mt-2">
                <ChangeIcon className={`h-4 w-4 ${changeColor}`} />
                <p className={`text-sm ${changeColor}`}>
                  {formatPercentage(portfolio.totalChangePercent24h)} (24h)
                </p>
              </div>
            </div>
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2 hover:bg-accent rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-5 w-5 text-muted-foreground ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div>
            <p className="text-muted-foreground text-sm">24h Change</p>
            <p className={`text-2xl font-bold mt-1 ${changeColor}`}>
              {formatCurrency(portfolio.totalChange24h)}
            </p>
            <p className={`text-sm mt-2 ${changeColor}`}>
              {formatPercentage(portfolio.totalChangePercent24h)}
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div>
            <p className="text-muted-foreground text-sm">Total Tokens</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {portfolio.tokens.length}
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Across {chainBreakdown.length} chains
            </p>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      {lastUpdated && (
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Last updated {formatTimeAgo(lastUpdated.getTime() / 1000)}</span>
        </div>
      )}

      {/* Chain Breakdown */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Portfolio by Chain</h3>
        <div className="space-y-3">
          {chainBreakdown.map((chain) => (
            <div key={chain.chainId} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">
                    {chain.chainName.slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{chain.chainName}</p>
                  <p className="text-sm text-muted-foreground">
                    {chain.tokens.length} token{chain.tokens.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  {formatCurrency(chain.totalValue)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {((chain.totalValue / portfolio.totalValue) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Token List */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Your Tokens</h3>
        <div className="space-y-4">
          {topTokens.map((token) => (
            <TokenCard key={`${token.chainId}-${token.address}`} token={token} />
          ))}
        </div>
        
        {portfolio.tokens.length > 10 && (
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Showing top 10 of {portfolio.tokens.length} tokens
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
