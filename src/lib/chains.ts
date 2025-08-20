import { Chain } from 'viem'
import { mainnet, polygon, arbitrum, base, optimism, bsc } from 'viem/chains'

export const supportedChains: readonly [Chain, ...Chain[]] = [
  mainnet,
  polygon,
  arbitrum,
  base,
  optimism,
  bsc,
] as const

export const chainLogos: Record<number, string> = {
  [mainnet.id]: '/chains/ethereum.svg',
  [polygon.id]: '/chains/polygon.svg',
  [arbitrum.id]: '/chains/arbitrum.svg',
  [base.id]: '/chains/base.svg',
  [optimism.id]: '/chains/optimism.svg',
  [bsc.id]: '/chains/bsc.svg',
}

export const chainNames: Record<number, string> = {
  [mainnet.id]: 'Ethereum',
  [polygon.id]: 'Polygon',
  [arbitrum.id]: 'Arbitrum',
  [base.id]: 'Base',
  [optimism.id]: 'Optimism',
  [bsc.id]: 'BSC',
}

export const getChainName = (chainId: number): string => {
  return chainNames[chainId] || 'Unknown Chain'
}

export const getChainLogo = (chainId: number): string => {
  return chainLogos[chainId] || '/chains/unknown.svg'
}
