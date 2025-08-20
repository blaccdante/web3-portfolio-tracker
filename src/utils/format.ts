import { formatUnits } from 'viem'

export function formatCurrency(value: number): string {
  if (value === 0) return '$0.00'
  if (value < 0.01) return '<$0.01'
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatCompactCurrency(value: number): string {
  if (value === 0) return '$0'
  if (value < 0.01) return '<$0.01'
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  })
  
  return formatter.format(value)
}

export function formatNumber(value: number, decimals: number = 2): string {
  if (value === 0) return '0'
  
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatTokenAmount(balance: string, decimals: number, displayDecimals: number = 4): string {
  const formatted = formatUnits(BigInt(balance), decimals)
  const num = parseFloat(formatted)
  
  if (num === 0) return '0'
  if (num < 0.0001) return '<0.0001'
  
  return formatNumber(num, displayDecimals)
}

export function formatAddress(address: string, length: number = 4): string {
  if (address.length <= 10) return address
  return `${address.slice(0, length + 2)}...${address.slice(-length)}`
}

export function formatPercentage(value: number): string {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

export function formatTimeAgo(timestamp: number): string {
  const now = Date.now()
  const diffMs = now - timestamp * 1000
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffDays > 0) return `${diffDays}d ago`
  if (diffHours > 0) return `${diffHours}h ago`
  if (diffMinutes > 0) return `${diffMinutes}m ago`
  return `${diffSeconds}s ago`
}

export function shortenHash(hash: string): string {
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`
}
