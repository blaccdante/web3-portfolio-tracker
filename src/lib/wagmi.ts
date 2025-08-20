import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { supportedChains } from './chains'

export const wagmiConfig = getDefaultConfig({
  appName: 'Web3 Portfolio Tracker',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-project-id',
  chains: supportedChains,
  ssr: true,
})
