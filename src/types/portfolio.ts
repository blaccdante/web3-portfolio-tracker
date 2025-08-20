export interface Token {
  address: string
  symbol: string
  name: string
  decimals: number
  chainId: number
  logoURI?: string
  balance: string
  balanceFormatted: string
  price?: number
  value?: number
  change24h?: number
}

export interface Portfolio {
  totalValue: number
  totalChange24h: number
  totalChangePercent24h: number
  tokens: Token[]
  lastUpdated: Date
}

export interface Transaction {
  hash: string
  from: string
  to: string
  value: string
  timestamp: number
  chainId: number
  token?: Token
  type: 'send' | 'receive' | 'swap' | 'contract_interaction'
  status: 'pending' | 'success' | 'failed'
}

export interface ChainBalance {
  chainId: number
  chainName: string
  totalValue: number
  tokens: Token[]
}

export interface PortfolioAnalytics {
  totalValue: number
  change24h: number
  changePercent24h: number
  chainBreakdown: ChainBalance[]
  topTokens: Token[]
  performanceHistory: {
    date: string
    value: number
  }[]
}
