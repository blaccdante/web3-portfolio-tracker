'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAccount } from 'wagmi'
import { Portfolio } from '@/types/portfolio'
import { generateMockPortfolioData, simulateRealTimeUpdates } from '@/lib/api'

export function usePortfolio() {
  const { address, isConnected } = useAccount()
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchPortfolio = useCallback(async () => {
    if (!address || !isConnected) {
      setPortfolio(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // In production, this would call real APIs
      const portfolioData = await generateMockPortfolioData(address)
      setPortfolio(portfolioData)
      setLastUpdated(portfolioData.lastUpdated)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch portfolio data')
    } finally {
      setIsLoading(false)
    }
  }, [address, isConnected])

  const refreshPortfolio = useCallback(() => {
    fetchPortfolio()
  }, [fetchPortfolio])

  // Fetch portfolio data when wallet connects
  useEffect(() => {
    if (isConnected && address) {
      fetchPortfolio()
    }
  }, [isConnected, address, fetchPortfolio])

  // Set up real-time updates
  useEffect(() => {
    if (!portfolio) return

    const cleanup = simulateRealTimeUpdates(portfolio, (updatedPortfolio) => {
      setPortfolio(updatedPortfolio)
      setLastUpdated(updatedPortfolio.lastUpdated)
    })

    return cleanup
  }, [portfolio?.tokens.length]) // Only restart when token count changes

  return {
    portfolio,
    isLoading,
    error,
    lastUpdated,
    refreshPortfolio,
    isConnected
  }
}
