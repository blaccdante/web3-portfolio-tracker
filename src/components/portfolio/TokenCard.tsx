'use client'

import { Token } from '@/types/portfolio'
import { formatCurrency, formatNumber, formatPercentage } from '@/utils/format'
import { getChainName, getChainLogo } from '@/lib/chains'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Image from 'next/image'

interface TokenCardProps {
  token: Token
}

export function TokenCard({ token }: TokenCardProps) {
  const changeColor = !token.change24h ? 'text-muted-foreground' :
    token.change24h > 0 ? 'text-green-500' :
    token.change24h < 0 ? 'text-red-500' : 'text-muted-foreground'

  const ChangeIcon = !token.change24h ? Minus :
    token.change24h > 0 ? TrendingUp :
    token.change24h < 0 ? TrendingDown : Minus

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">
              {token.symbol.slice(0, 2)}
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <p className="font-semibold text-foreground">{token.symbol}</p>
              <div className="flex items-center space-x-1">
                <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">
                    {getChainName(token.chainId).slice(0, 1)}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {getChainName(token.chainId)}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{token.name}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="font-semibold text-foreground">
            {formatCurrency(token.value || 0)}
          </p>
          <div className="flex items-center justify-end space-x-1">
            <ChangeIcon className={`h-3 w-3 ${changeColor}`} />
            <p className={`text-sm ${changeColor}`}>
              {token.change24h ? formatPercentage(token.change24h) : '0.00%'}
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground">Balance</p>
          <p className="font-medium">
            {formatNumber(parseFloat(token.balanceFormatted), 4)} {token.symbol}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Price</p>
          <p className="font-medium">
            {token.price ? formatCurrency(token.price) : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  )
}
