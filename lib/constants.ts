import { Category, Difficulty, TipCategory } from '@/types'

export const CATEGORIES: { value: Category; label: string; description: string; icon: string }[] = [
  {
    value: 'smart-contracts',
    label: 'Smart Contracts',
    description: 'Solidity development, contract patterns, and EVM optimization',
    icon: '📜',
  },
  {
    value: 'defi',
    label: 'DeFi',
    description: 'Decentralized finance protocols, AMMs, and yield strategies',
    icon: '💰',
  },
  {
    value: 'nfts',
    label: 'NFTs',
    description: 'ERC-721, ERC-1155, metadata, and marketplaces',
    icon: '🎨',
  },
  {
    value: 'security',
    label: 'Security',
    description: 'Auditing, vulnerability detection, and best practices',
    icon: '🔒',
  },
  {
    value: 'testing',
    label: 'Testing',
    description: 'Foundry, Hardhat, fuzzing, and test coverage',
    icon: '🧪',
  },
  {
    value: 'deployment',
    label: 'Deployment',
    description: 'Multi-chain deployment, verification, and DevOps',
    icon: '🚀',
  },
]

export const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: 'beginner', label: 'Beginner', color: 'text-green-400' },
  { value: 'intermediate', label: 'Intermediate', color: 'text-yellow-400' },
  { value: 'advanced', label: 'Advanced', color: 'text-red-400' },
]

export const POPULAR_TAGS = [
  'ERC-20',
  'ERC-721',
  'ERC-1155',
  'Foundry',
  'Hardhat',
  'Solidity',
  'Vyper',
  'OpenZeppelin',
  'gas-optimization',
  'upgradeable',
  'proxy',
  'Uniswap',
  'Aave',
  'Chainlink',
  'oracles',
  'multisig',
  'governance',
  'staking',
  'bridge',
  'layer-2',
]

export const getCategoryByValue = (value: Category) => {
  return CATEGORIES.find((c) => c.value === value)
}

export const getDifficultyByValue = (value: Difficulty) => {
  return DIFFICULTIES.find((d) => d.value === value)
}

export const TIP_CATEGORIES: { value: TipCategory; label: string; icon: string }[] = [
  { value: 'homepage', label: 'Homepage & Landing', icon: '🏠' },
  { value: 'code-review', label: 'Code Review', icon: '🔍' },
  { value: 'debugging', label: 'Debugging', icon: '🐛' },
  { value: 'architecture', label: 'Architecture', icon: '🏗️' },
  { value: 'refactoring', label: 'Refactoring', icon: '♻️' },
  { value: 'testing', label: 'Testing', icon: '🧪' },
  { value: 'security', label: 'Security Audit', icon: '🔒' },
  { value: 'documentation', label: 'Documentation', icon: '📝' },
  { value: 'performance', label: 'Performance', icon: '⚡' },
  { value: 'general', label: 'General Tips', icon: '💡' },
]

export const getTipCategoryByValue = (value: TipCategory) => {
  return TIP_CATEGORIES.find((c) => c.value === value)
}
