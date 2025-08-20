import axios from 'axios'
import { Token, Portfolio, ChainBalance } from '@/types/portfolio'
import { formatUnits } from 'viem'
import { supportedChains, getChainName } from './chains'

// CoinGecko API for price data
const COINGECKO_API = 'https://api.coingecko.com/api/v3'

// Popular token addresses for demo (in production, you'd get these dynamically)
const POPULAR_TOKENS: Record<number, Array<{ address: string; symbol: string; name: string; decimals: number }>> = {
  1: [ // Ethereum
    { address: '0xA0b86a33E6417c00De703E75d9E38b22Eb52b41a', symbol: 'WETH', name: 'Wrapped Ether', decimals: 18 },
    { address: '0xA0b73E1Ff0B80914AB6fe0444E65848C4C34450b', symbol: 'USDC', name: 'USD Coin', decimals: 6 },
    { address: '0xdac17f958d2ee523a2206206994597c13d831ec7', symbol: 'USDT', name: 'Tether USD', decimals: 6 },
  ],
  137: [ // Polygon
    { address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619', symbol: 'WETH', name: 'Wrapped Ether', decimals: 18 },
    { address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', symbol: 'USDC', name: 'USD Coin', decimals: 6 },
  ],
  42161: [ // Arbitrum
    { address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1', symbol: 'WETH', name: 'Wrapped Ether', decimals: 18 },
    { address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', symbol: 'USDT', name: 'Tether USD', decimals: 6 },
  ]
}

export interface PriceData {
  [tokenSymbol: string]: {
    usd: number
    usd_24h_change: number
  }
}

// Fetch token prices from CoinGecko
export async function fetchTokenPrices(symbols: string[]): Promise<PriceData> {
  try {
    const response = await axios.get(`${COINGECKO_API}/simple/price`, {
      params: {
        ids: symbols.join(','),
        vs_currencies: 'usd',
        include_24hr_change: 'true'
      }
    })
    return response.data
  } catch (error) {
    console.error('Error fetching prices:', error)
    return {}
  }
}

// Generate mock portfolio data for demonstration
// In production, this would fetch real data from blockchain APIs
export async function generateMockPortfolioData(address: string): Promise<Portfolio> {
  const tokens: Token[] = []
  let totalValue = 0
  let totalChange24h = 0

  // Generate mock data for each supported chain
  for (const chain of supportedChains) {
    const chainTokens = POPULAR_TOKENS[chain.id] || []
    
    // Add 1-3 random tokens per chain
    const numTokens = Math.floor(Math.random() * 3) + 1
    
    for (let i = 0; i < numTokens && i < chainTokens.length; i++) {
      const tokenInfo = chainTokens[i]
      
      // Generate random balance
      const randomBalance = (Math.random() * 10 + 0.1).toFixed(4)
      const balanceWei = BigInt(Math.floor(parseFloat(randomBalance) * Math.pow(10, tokenInfo.decimals)))
      
      // Generate random price
      const randomPrice = tokenInfo.symbol === 'USDC' || tokenInfo.symbol === 'USDT' 
        ? 1 
        : tokenInfo.symbol === 'WETH' 
          ? 2500 + (Math.random() * 500)
          : Math.random() * 100 + 1
      
      const value = parseFloat(randomBalance) * randomPrice
      const change24h = (Math.random() - 0.5) * 10 // Random change between -5% and +5%
      
      const token: Token = {
        address: tokenInfo.address,
        symbol: tokenInfo.symbol,
        name: tokenInfo.name,
        decimals: tokenInfo.decimals,
        chainId: chain.id,
        balance: balanceWei.toString(),
        balanceFormatted: randomBalance,
        price: randomPrice,
        value: value,
        change24h: change24h
      }
      
      tokens.push(token)
      totalValue += value
      totalChange24h += value * (change24h / 100)
    }
  }

  const totalChangePercent24h = totalValue > 0 ? (totalChange24h / totalValue) * 100 : 0

  return {
    totalValue,
    totalChange24h,
    totalChangePercent24h,
    tokens,
    lastUpdated: new Date()
  }
}

// Get portfolio breakdown by chain
export function getPortfolioByChain(portfolio: Portfolio): ChainBalance[] {
  const chainMap = new Map<number, ChainBalance>()

  portfolio.tokens.forEach(token => {
    const existing = chainMap.get(token.chainId)
    if (existing) {
      existing.tokens.push(token)
      existing.totalValue += token.value || 0
    } else {
      chainMap.set(token.chainId, {
        chainId: token.chainId,
        chainName: getChainName(token.chainId),
        totalValue: token.value || 0,
        tokens: [token]
      })
    }
  })

  return Array.from(chainMap.values()).sort((a, b) => b.totalValue - a.totalValue)
}

// Simulate real-time price updates
export function simulateRealTimeUpdates(
  portfolio: Portfolio, 
  callback: (updatedPortfolio: Portfolio) => void
) {
  const interval = setInterval(() => {
    // Update prices with small random changes
    const updatedTokens = portfolio.tokens.map(token => {
      if (!token.price) return token
      
      const priceChange = (Math.random() - 0.5) * 0.02 // ±1% change
      const newPrice = token.price * (1 + priceChange)
      const newValue = parseFloat(token.balanceFormatted) * newPrice
      
      return {
        ...token,
        price: newPrice,
        value: newValue,
        change24h: token.change24h + priceChange * 100
      }
    })

    const totalValue = updatedTokens.reduce((sum, token) => sum + (token.value || 0), 0)
    const totalChange24h = updatedTokens.reduce((sum, token) => {
      return sum + (token.value || 0) * ((token.change24h || 0) / 100)
    }, 0)
    const totalChangePercent24h = totalValue > 0 ? (totalChange24h / totalValue) * 100 : 0

    const updatedPortfolio: Portfolio = {
      ...portfolio,
      tokens: updatedTokens,
      totalValue,
      totalChange24h,
      totalChangePercent24h,
      lastUpdated: new Date()
    }

    callback(updatedPortfolio)
  }, 5000) // Update every 5 seconds

  return () => clearInterval(interval)
}
