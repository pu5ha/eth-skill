-- Seed data for ETH Skills Dashboard
-- Run this after creating the schema to add initial skills

-- Insert sample approved skills
INSERT INTO skills (name, slug, description, author_name, author_github, github_url, installation, usage_examples, category, tags, difficulty, compatibility, version, status, upvote_count, github_stars) VALUES

-- Featured Skills (Real Community Projects)

('Trail of Bits Security Skills', 'trail-of-bits-skills', 'A comprehensive security-focused plugin marketplace from Trail of Bits featuring 27+ plugins for smart contract security, code auditing, verification, and more. Includes vulnerability scanners for 6 blockchains, differential review tools, Semgrep rule creation, constant-time analysis for cryptographic code, and property-based testing guidance.', 'Trail of Bits', 'trailofbits', 'https://github.com/trailofbits/skills', '# Install from the public marketplace
/plugin marketplace add trailofbits/skills

# Browse available plugins
/plugin menu

# For local development, navigate to parent directory then:
/plugins marketplace add ./skills', '## Available Plugin Categories

**Smart Contract Security** (2 plugins)
- Vulnerability scanners supporting 6 blockchains
- Entry point analyzer for auditing

**Code Auditing** (9 plugins)
- Differential review for code changes
- Semgrep rule creation
- Static analysis tools
- Identify error-prone APIs and dangerous configurations

**Verification** (3 plugins)
- Constant-time analysis for cryptographic code
- Property-based testing guidance
- Specification compliance checking

## Example Usage

```
Audit this smart contract for vulnerabilities
```

```
Create Semgrep rules to detect reentrancy patterns
```

## Notable Achievement
The constant-time-analysis skill helped identify a timing side-channel in ML-DSA signing for RustCrypto.', 'security', ARRAY['security', 'audit', 'Trail of Bits', 'Semgrep', 'static-analysis', 'verification'], 'advanced', 'Claude Code v1.0+, Cursor, Codex, MCP-compatible agents', '1.0.0', 'approved', 156, 892),

('Uniswap V4 Hooks Skill', 'uniswap-v4-hooks', 'A specialized AI assistant skill for building secure Uniswap V4 hooks. Combines security best practices, real audit findings from Certora and ABDK, and production-tested code patterns. Features vulnerability education, risk assessment tools, and testing patterns for Foundry.', 'Igor Yuzo', 'igoryuzo', 'https://github.com/igoryuzo/uniswapV4-hooks-skill', '# Install via npx (recommended)
npx skills add https://github.com/igoryuzo/uniswapV4-hooks-skill

# Manual installation
# Clone the repo and add to your Claude Code skills directory', '## Security Foundations
- Access control and PoolManager verification patterns
- Delta accounting rules and overflow prevention
- Reentrancy protection guidance
- msg.sender identification through trusted routers

## Vulnerability Education
- NoOp/BeforeSwapReturnDelta rug pull attack awareness
- Fee calculation error patterns from Certora audits
- Timestamp validation issues
- Token hazard recognition (rebasing, fee-on-transfer)

## Development Resources
```
Help me create a custom hook for beforeSwap
```

```
What are the security considerations for my V4 hook?
```

## Risk Assessment
- Self-scoring framework (0-33 scale)
- Audit requirement tier classification
- Pre-deployment security checklists

## Knowledge Sources
Documentation draws from Uniswap official V4 security framework, Certora and ABDK audit reports, real exploit analyses, and 50+ production hook examples.', 'defi', ARRAY['Uniswap', 'V4', 'hooks', 'DeFi', 'security', 'PoolManager'], 'advanced', 'Claude Code v1.0+, auto-activates for Uniswap/hooks discussions', '1.0.0', 'approved', 89, 234),

('Ethereum Wingman', 'ethereum-wingman', 'An AI agent skill that serves as a comprehensive Ethereum development tutor. Helps developers learn smart contract creation through guided challenges based on SpeedRun Ethereum, security education, and Scaffold-ETH 2 integration. Covers DeFi protocols, ERC standards, and common security gotchas.', 'Austin Griffith', 'austintgriffith', 'https://github.com/austintgriffith/ethereum-wingman', '# Install via npx (recommended)
npx skills add austintgriffith/ethereum-wingman

# Works with multiple platforms:
# - Claude Code
# - Cursor (copy .cursorrules)
# - Codex
# - OpenCode
# - MCP-compatible agents', '## Learning Modes

**Teaching Mode**
```
Explain how Uniswap V2 AMM pricing works
```

**Code Review Mode**
```
Audit this contract for vulnerabilities
```

**Build Mode**
```
Help me create a staking contract with Scaffold-ETH 2
```

**Debug Mode**
```
Why is my transaction reverting with "insufficient allowance"?
```

## Knowledge Coverage
- 12 SpeedRun Ethereum challenges
- DeFi protocols: Uniswap, Aave, Compound
- ERC standards: ERC-20, 721, 1155, 4626
- Security gotchas and best practices

## Key Teaching Point
"Nothing is automatic on Ethereum" - functions need:
1. Public accessibility
2. Caller incentives
3. Sufficient economic rewards for gas costs

## Scaffold-ETH 2 Integration
Automatically scaffolds projects with Foundry and fork mode for development.', 'smart-contracts', ARRAY['Scaffold-ETH', 'learning', 'SpeedRun', 'DeFi', 'ERC-20', 'ERC-721', 'security'], 'beginner', 'Claude Code, Cursor, Codex, OpenCode, MCP-compatible', '1.0.0', 'approved', 124, 567),

-- Smart Contracts
('Solidity Optimizer', 'solidity-optimizer', 'Analyzes Solidity contracts for gas optimization opportunities. Identifies expensive operations, suggests storage patterns, and recommends inline assembly where appropriate.', 'ETH Skills Team', 'ethskills', 'https://github.com/ethskills/solidity-optimizer', '# Add to your Claude Code settings
claude mcp add solidity-optimizer

# Or add manually to settings.json
{
  "skills": {
    "solidity-optimizer": {
      "description": "Optimize Solidity contracts for gas efficiency"
    }
  }
}', '## Basic Usage

Ask Claude to optimize your contract:

```
Analyze this contract for gas optimizations:
[paste your Solidity code]
```

## Advanced Usage

```
Focus on storage optimizations in my ERC-721 contract
```

The skill will:
- Identify storage slot packing opportunities
- Suggest calldata vs memory usage
- Recommend unchecked blocks for safe math
- Point out redundant SLOADs', 'smart-contracts', ARRAY['Solidity', 'gas-optimization', 'EVM'], 'intermediate', 'Claude Code v1.0+, works best with Opus', '1.2.0', 'approved', 42, 156),

('ERC-20 Generator', 'erc20-generator', 'Generates production-ready ERC-20 token contracts with customizable features including mintable, burnable, pausable, and permit extensions.', 'TokenForge', 'tokenforge', 'https://github.com/tokenforge/erc20-gen', 'claude mcp add erc20-generator', '## Generate a Basic Token

```
Create an ERC-20 token called "MyToken" with symbol "MTK" and 18 decimals
```

## With Extensions

```
Create a mintable, burnable ERC-20 with permit (EIP-2612) support
```

## With Access Control

```
Create an ERC-20 with role-based minting using OpenZeppelin AccessControl
```', 'smart-contracts', ARRAY['ERC-20', 'Solidity', 'OpenZeppelin', 'tokens'], 'beginner', 'Claude Code v1.0+', '2.0.0', 'approved', 38, 89),

('Foundry Test Writer', 'foundry-test-writer', 'Automatically generates comprehensive Foundry test suites for Solidity contracts. Covers happy paths, edge cases, reverts, and fuzz tests.', 'Test Labs', 'testlabs', NULL, 'claude mcp add foundry-test-writer', '## Generate Tests

```
Write Foundry tests for this contract:
[paste contract]
```

## Specific Test Types

```
Write fuzz tests for the transfer function
Write invariant tests for my AMM
```

The skill generates:
- Unit tests with setUp
- Fuzz tests with reasonable bounds
- Invariant tests for stateful testing
- Fork tests when needed', 'testing', ARRAY['Foundry', 'testing', 'Solidity', 'forge'], 'intermediate', 'Requires Foundry installed', '1.0.0', 'approved', 35, 0),

-- DeFi
('Uniswap V3 Integration', 'uniswap-v3-integration', 'Helps integrate Uniswap V3 pools, positions, and swaps. Generates router interactions, liquidity management, and price oracle code.', 'DeFi Builders', 'defibuilders', 'https://github.com/defibuilders/uni-v3-skill', 'claude mcp add uniswap-v3-integration', '## Swap Integration

```
Create a contract that swaps ETH for USDC using Uniswap V3
```

## Liquidity Provision

```
Generate code to add liquidity to a V3 pool with specified price range
```

## Price Oracles

```
Implement TWAP oracle using Uniswap V3 pool
```', 'defi', ARRAY['Uniswap', 'DeFi', 'AMM', 'liquidity', 'swaps'], 'advanced', 'Claude Code v1.0+, Opus recommended for complex integrations', '1.1.0', 'approved', 31, 178),

('Aave V3 Lending', 'aave-v3-lending', 'Integrates Aave V3 lending protocol. Generates supply, borrow, repay, and liquidation code with proper health factor management.', 'Lending Protocol Team', 'lendingteam', NULL, 'claude mcp add aave-v3-lending', '## Supply Assets

```
Create a contract to supply WETH to Aave V3 and enable it as collateral
```

## Flash Loans

```
Implement an Aave V3 flash loan for arbitrage
```

## Health Factor Monitoring

```
Build a bot that monitors and maintains health factor above 1.5
```', 'defi', ARRAY['Aave', 'DeFi', 'lending', 'flash-loans'], 'advanced', 'Claude Code v1.0+', '1.0.0', 'approved', 28, 0),

-- NFTs
('NFT Collection Builder', 'nft-collection-builder', 'Creates complete NFT collections with ERC-721A for gas-efficient batch minting, on-chain metadata, royalties (EIP-2981), and reveal mechanics.', 'NFT Studio', 'nftstudio', 'https://github.com/nftstudio/collection-builder', 'claude mcp add nft-collection-builder', '## Basic Collection

```
Create an NFT collection with 10,000 supply, 0.08 ETH mint price, and 5% royalties
```

## With Allowlist

```
Add merkle-tree based allowlist with separate mint price
```

## Reveal Mechanism

```
Implement delayed reveal with IPFS metadata and provenance hash
```', 'nfts', ARRAY['ERC-721', 'NFT', 'ERC-721A', 'royalties'], 'beginner', 'Claude Code v1.0+', '2.1.0', 'approved', 27, 124),

('On-Chain SVG Generator', 'onchain-svg-generator', 'Creates fully on-chain SVG NFTs with dynamic traits, animations, and generative art. No IPFS needed - everything lives on the blockchain.', 'Generative Labs', 'genlabs', NULL, 'claude mcp add onchain-svg-generator', '## Static SVG NFT

```
Create an on-chain SVG NFT with colored shapes based on token ID
```

## Animated NFT

```
Generate an animated SVG NFT with CSS animations stored on-chain
```

## Generative Art

```
Create generative art NFT using token ID as seed for deterministic randomness
```', 'nfts', ARRAY['NFT', 'SVG', 'on-chain', 'generative-art', 'ERC-721'], 'advanced', 'Claude Code v1.0+, Opus recommended', '1.0.0', 'approved', 24, 0),

-- Security
('Reentrancy Guard', 'reentrancy-guard', 'Analyzes contracts for reentrancy vulnerabilities and implements proper guards. Detects cross-function and cross-contract reentrancy patterns.', 'Security First', 'securityfirst', 'https://github.com/securityfirst/reentrancy-skill', 'claude mcp add reentrancy-guard', '## Vulnerability Detection

```
Check this contract for reentrancy vulnerabilities:
[paste contract]
```

## Add Protection

```
Add reentrancy protection to my withdrawal function
```

## Cross-Contract Analysis

```
Analyze these interacting contracts for reentrancy:
[paste multiple contracts]
```', 'security', ARRAY['security', 'reentrancy', 'audit', 'Solidity'], 'intermediate', 'Claude Code v1.0+', '1.3.0', 'approved', 33, 67),

('Access Control Auditor', 'access-control-auditor', 'Reviews and implements access control patterns. Supports OpenZeppelin AccessControl, Ownable, and custom permission schemes.', 'Audit DAO', 'auditdao', NULL, 'claude mcp add access-control-auditor', '## Audit Existing

```
Review the access control in this contract:
[paste contract]
```

## Implement Role-Based

```
Add role-based access control with ADMIN, MINTER, and PAUSER roles
```

## Timelock Integration

```
Add timelock to admin functions with 24-hour delay
```', 'security', ARRAY['security', 'access-control', 'OpenZeppelin', 'governance'], 'intermediate', 'Claude Code v1.0+', '1.0.0', 'approved', 22, 0),

-- Testing
('Hardhat Test Suite', 'hardhat-test-suite', 'Generates comprehensive Hardhat test suites with Chai assertions, ethers.js interactions, and coverage-focused test cases.', 'Test Engineers', 'testengineers', 'https://github.com/testengineers/hardhat-tests', 'claude mcp add hardhat-test-suite', '## Generate Tests

```
Write Hardhat tests for:
[paste contract]
```

## With Gas Reporting

```
Add gas reporting to my test suite
```

## Fork Testing

```
Write tests that fork mainnet at block 18000000
```', 'testing', ARRAY['Hardhat', 'testing', 'ethers.js', 'Chai'], 'beginner', 'Requires Hardhat v2.0+', '1.2.0', 'approved', 21, 98),

('Slither Analyzer', 'slither-analyzer', 'Integrates Slither static analysis with actionable fix suggestions. Prioritizes findings by severity and provides remediation code.', 'Static Analysis Co', 'staticanalysis', NULL, 'claude mcp add slither-analyzer', '## Run Analysis

```
Run Slither on my contract and explain the findings
```

## Fix Suggestions

```
How do I fix the "arbitrary-send-eth" finding in my contract?
```

## Configuration

```
Generate optimal slither.config.json for my project
```', 'testing', ARRAY['Slither', 'security', 'static-analysis', 'audit'], 'intermediate', 'Requires Slither installed', '1.1.0', 'approved', 19, 0),

-- Deployment
('Multi-Chain Deployer', 'multi-chain-deployer', 'Deploys contracts across multiple EVM chains with deterministic addresses using CREATE2. Handles verification on all major block explorers.', 'Deploy Labs', 'deploylabs', 'https://github.com/deploylabs/multichain', 'claude mcp add multi-chain-deployer', '## Same Address Deployment

```
Deploy my contract to Ethereum, Polygon, and Arbitrum with the same address
```

## With Verification

```
Deploy and verify on Etherscan, Polygonscan, and Arbiscan
```

## Upgrade Proxy

```
Deploy a UUPS proxy across chains with consistent addresses
```', 'deployment', ARRAY['deployment', 'CREATE2', 'multi-chain', 'verification'], 'advanced', 'Claude Code v1.0+', '1.0.0', 'approved', 26, 145),

('Gas Estimator', 'gas-estimator', 'Accurately estimates gas costs for deployments and transactions across different networks. Accounts for L2 data costs and EIP-1559 dynamics.', 'Gas Station', 'gasstation', NULL, 'claude mcp add gas-estimator', '## Estimate Deployment

```
Estimate gas cost to deploy this contract on mainnet:
[paste contract]
```

## L2 Comparison

```
Compare deployment costs on Ethereum vs Arbitrum vs Optimism
```

## Transaction Costs

```
Estimate gas for minting 10 NFTs in current market conditions
```', 'deployment', ARRAY['gas', 'deployment', 'L2', 'optimization'], 'beginner', 'Claude Code v1.0+', '1.0.0', 'approved', 18, 0);


-- Insert sample tips
INSERT INTO tips (title, slug, description, prompt, category, tags, author_name, author_github, status, upvote_count) VALUES

('Messaging Clarity Audit', 'messaging-clarity-audit', 'Comprehensive homepage/landing page audit that evaluates messaging clarity, first impressions, cognitive load, and trust signals. Returns structured tables with actionable feedback.', '# Messaging Clarity Audit

Evaluate this website''s messaging. Be direct and candid. No fluff.

## Table 1: Core Message
| Question | Answer (1 sentence max) |
|----------|------------------------|
| What is this? | |
| Who is it for? | |
| What''s the ONE action? | |

## Table 2: First Impression (5 seconds)
| Aspect | Pass/Fail | Issue |
|--------|-----------|-------|
| Headline clarity | | |
| Value proposition | | |
| Visual hierarchy | | |
| Trust signals visible | | |

## Table 3: Cognitive Load
| Element | Load Level | Recommendation |
|---------|------------|----------------|
| Navigation options | | |
| Text density | | |
| CTA count | | |
| Form fields | | |

## Table 4: Objection Handling
| Common Objection | Addressed? | Where/How |
|-----------------|------------|-----------|
| "Is this legit?" | | |
| "How much does it cost?" | | |
| "Will this work for me?" | | |
| "What if I need help?" | | |

## Summary
- Top 3 wins:
- Top 3 problems:
- Priority fix:', 'homepage', ARRAY['landing-page', 'UX', 'copywriting', 'audit'], 'Community', NULL, 'approved', 45),

('Code Review Checklist', 'code-review-checklist', 'Systematic code review prompt that checks for security vulnerabilities, code quality, performance issues, and maintainability concerns.', '# Code Review Checklist

Review this code systematically. For each category, provide specific line numbers and actionable feedback.

## 1. Security
- [ ] Input validation
- [ ] Authentication/authorization
- [ ] Data sanitization
- [ ] Sensitive data exposure
- [ ] Error message information leakage

## 2. Code Quality
- [ ] Single responsibility principle
- [ ] DRY violations
- [ ] Magic numbers/strings
- [ ] Naming conventions
- [ ] Comment quality and necessity

## 3. Performance
- [ ] N+1 queries
- [ ] Unnecessary loops
- [ ] Memory leaks
- [ ] Caching opportunities
- [ ] Async/await usage

## 4. Maintainability
- [ ] Test coverage gaps
- [ ] Documentation needs
- [ ] Error handling consistency
- [ ] Logging adequacy
- [ ] Configuration management

## 5. Edge Cases
- [ ] Null/undefined handling
- [ ] Empty arrays/objects
- [ ] Boundary conditions
- [ ] Concurrent access
- [ ] Network failures

For each issue found, provide:
1. Location (file:line)
2. Severity (Critical/High/Medium/Low)
3. Current code snippet
4. Suggested fix', 'code-review', ARRAY['code-quality', 'security', 'best-practices'], 'Community', NULL, 'approved', 38),

('Debug Detective', 'debug-detective', 'Structured debugging approach that systematically identifies root causes by examining symptoms, forming hypotheses, and testing assumptions.', '# Debug Detective Protocol

I have a bug. Help me find the root cause systematically.

## Step 1: Symptom Documentation
Describe:
- Expected behavior:
- Actual behavior:
- Error messages (exact text):
- When it started:
- Frequency (always/sometimes/rarely):

## Step 2: Environment Check
- [ ] Works in other environments? (dev/staging/prod)
- [ ] Works for other users?
- [ ] Recently changed code?
- [ ] Recently changed dependencies?
- [ ] Recently changed configuration?

## Step 3: Hypothesis Formation
Based on symptoms, list 3 most likely causes:
1.
2.
3.

## Step 4: Isolation Strategy
For each hypothesis, what single test would prove/disprove it?

## Step 5: Minimal Reproduction
Can you reproduce with:
- Simplest possible input?
- Fresh environment?
- Single component isolated?

## Step 6: Binary Search
If the bug is in a range of commits/changes:
- First known good state:
- First known bad state:
- Midpoint to test:

After each test, I''ll help narrow down further.', 'debugging', ARRAY['debugging', 'troubleshooting', 'systematic'], 'Community', NULL, 'approved', 32),

('Architecture Decision Record', 'architecture-decision-record', 'Template for documenting important architectural decisions with context, options considered, and rationale.', '# Architecture Decision Record (ADR)

Help me document this architectural decision.

## Title
[Short present-tense imperative phrase, e.g., "Use PostgreSQL for primary database"]

## Status
[Proposed | Accepted | Deprecated | Superseded]

## Context
What is the issue that we''re seeing that is motivating this decision?
- Business context:
- Technical context:
- Current pain points:

## Decision Drivers
- [ ] Driver 1 (e.g., scalability requirements)
- [ ] Driver 2 (e.g., team expertise)
- [ ] Driver 3 (e.g., budget constraints)

## Options Considered

### Option 1: [Name]
- Description:
- Pros:
- Cons:
- Effort estimate:

### Option 2: [Name]
- Description:
- Pros:
- Cons:
- Effort estimate:

### Option 3: [Name]
- Description:
- Pros:
- Cons:
- Effort estimate:

## Decision
We will use [chosen option] because:
1.
2.
3.

## Consequences
### Positive
-

### Negative
-

### Risks
-

## Follow-up Actions
- [ ] Action 1
- [ ] Action 2', 'architecture', ARRAY['architecture', 'documentation', 'decision-making'], 'Community', NULL, 'approved', 28),

('Refactor Safety Net', 'refactor-safety-net', 'Pre-refactoring checklist that ensures you have proper tests, understand the current behavior, and have a safe rollback plan.', '# Refactor Safety Net

Before refactoring, let''s establish a safety net.

## 1. Current State Documentation
- What does this code currently do?
- Who/what depends on this code?
- What are the known edge cases?
- Are there any undocumented behaviors being relied upon?

## 2. Test Coverage Check
- [ ] Unit tests exist for core logic
- [ ] Integration tests cover main flows
- [ ] Edge cases are tested
- [ ] Error paths are tested

Missing tests to write BEFORE refactoring:
1.
2.
3.

## 3. Behavior Snapshot
Create characterization tests:
```
Given [input], the current output is [output]
```
List all important input/output pairs to preserve.

## 4. Refactoring Goals
- [ ] Goal 1:
- [ ] Goal 2:
What should NOT change:
-

## 5. Incremental Plan
Break refactoring into small, testable steps:
1. Step 1 (tests should still pass)
2. Step 2 (tests should still pass)
3. Step 3 (tests should still pass)

## 6. Rollback Plan
- How long to detect issues?
- How to rollback?
- Who needs to be notified?

## 7. Definition of Done
- [ ] All existing tests pass
- [ ] New tests added for new structure
- [ ] No behavior changes (unless intentional)
- [ ] Code review completed
- [ ] Documentation updated', 'refactoring', ARRAY['refactoring', 'testing', 'best-practices', 'safety'], 'Community', NULL, 'approved', 25),

('Test Case Generator', 'test-case-generator', 'Generates comprehensive test cases by systematically exploring equivalence classes, boundary conditions, and error scenarios.', '# Test Case Generator

Generate comprehensive test cases for this function/feature.

## 1. Function Under Test
- Name:
- Purpose:
- Inputs:
- Outputs:
- Side effects:

## 2. Equivalence Classes
For each input parameter, identify distinct classes:

| Parameter | Valid Classes | Invalid Classes |
|-----------|---------------|-----------------|
| | | |

## 3. Boundary Values
For numeric/string inputs:
| Parameter | Min | Min+1 | Nominal | Max-1 | Max | Beyond |
|-----------|-----|-------|---------|-------|-----|--------|
| | | | | | | |

## 4. Special Values
- [ ] Null/undefined
- [ ] Empty string/array
- [ ] Zero
- [ ] Negative numbers
- [ ] Very large values
- [ ] Unicode/special characters
- [ ] Whitespace only

## 5. State-Based Tests
| Initial State | Action | Expected State |
|--------------|--------|----------------|
| | | |

## 6. Error Scenarios
| Scenario | Expected Error | Recovery |
|----------|---------------|----------|
| | | |

## 7. Interaction Tests
| Component A State | Component B State | Expected Behavior |
|-------------------|-------------------|-------------------|
| | | |

## 8. Performance Edge Cases
- Maximum load
- Concurrent access
- Resource exhaustion

Generate test code for the highest priority cases.', 'testing', ARRAY['testing', 'test-cases', 'QA', 'coverage'], 'Community', NULL, 'approved', 22),

('Security Audit Prompt', 'security-audit-prompt', 'Systematic security review focusing on OWASP top 10, authentication, authorization, and data protection vulnerabilities.', '# Security Audit

Perform a security audit on this code/application.

## 1. OWASP Top 10 Check
For each vulnerability type, assess risk:

| Vulnerability | Risk Level | Found? | Location |
|--------------|------------|--------|----------|
| A01: Broken Access Control | | | |
| A02: Cryptographic Failures | | | |
| A03: Injection | | | |
| A04: Insecure Design | | | |
| A05: Security Misconfiguration | | | |
| A06: Vulnerable Components | | | |
| A07: Auth Failures | | | |
| A08: Data Integrity Failures | | | |
| A09: Logging Failures | | | |
| A10: SSRF | | | |

## 2. Authentication Review
- [ ] Password storage (hashing algorithm?)
- [ ] Session management
- [ ] Multi-factor authentication
- [ ] Password reset flow
- [ ] Account lockout policy
- [ ] Token expiration

## 3. Authorization Review
- [ ] Role-based access control
- [ ] Resource-level permissions
- [ ] API endpoint protection
- [ ] Privilege escalation paths

## 4. Data Protection
- [ ] Data at rest encryption
- [ ] Data in transit encryption
- [ ] PII handling
- [ ] Sensitive data logging
- [ ] Data retention policies

## 5. Input Validation
- [ ] Server-side validation
- [ ] Parameterized queries
- [ ] Output encoding
- [ ] File upload restrictions

## 6. Findings Summary
| Finding | Severity | CVSS | Remediation |
|---------|----------|------|-------------|
| | | | |

Priority fixes:
1.
2.
3.', 'security', ARRAY['security', 'audit', 'OWASP', 'vulnerabilities'], 'Community', NULL, 'approved', 35),

('Documentation Generator', 'documentation-generator', 'Generates comprehensive documentation including README, API docs, and inline comments following best practices.', '# Documentation Generator

Create comprehensive documentation for this code/project.

## 1. README Structure
Generate a README with:

### Project Title & Description
- One-line description
- Key features (3-5 bullet points)
- Demo/screenshot placeholder

### Quick Start
```bash
# Installation steps
# Configuration steps
# Run command
```

### Usage Examples
Show 2-3 common use cases with code

### API Reference
| Endpoint/Function | Parameters | Returns | Description |
|-------------------|------------|---------|-------------|
| | | | |

### Configuration
| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| | | | |

### Contributing
- How to set up dev environment
- Code style guide
- PR process

### License
[Appropriate license]

## 2. Inline Documentation
For each public function/method:
```
/**
 * Brief description
 *
 * @param {Type} name - Description
 * @returns {Type} Description
 * @throws {ErrorType} When condition
 * @example
 * // Usage example
 */
```

## 3. Architecture Documentation
- High-level system diagram
- Component responsibilities
- Data flow description
- Integration points

## 4. Changelog Entry
For current version:
### [Version] - Date
#### Added
-
#### Changed
-
#### Fixed
- ', 'documentation', ARRAY['documentation', 'README', 'API-docs', 'comments'], 'Community', NULL, 'approved', 18),

('Performance Profiler', 'performance-profiler', 'Identifies performance bottlenecks through systematic analysis of algorithms, database queries, memory usage, and network calls.', '# Performance Profiler

Analyze this code/system for performance issues.

## 1. Complexity Analysis
For each significant function:
| Function | Time Complexity | Space Complexity | Concern? |
|----------|-----------------|------------------|----------|
| | | | |

## 2. Hot Path Identification
- What''s the most frequently executed code?
- What''s the most time-consuming operation?
- What''s the critical user-facing path?

## 3. Database Analysis
| Query | Estimated Rows | Has Index? | N+1 Risk? |
|-------|---------------|------------|-----------|
| | | | |

Missing indexes:
-

Optimization opportunities:
-

## 4. Memory Analysis
- Large object allocations
- Object retention issues
- Caching opportunities
- Memory leaks

## 5. Network Analysis
| Call | Frequency | Latency | Cacheable? |
|------|-----------|---------|------------|
| | | | |

Batching opportunities:
-

## 6. Resource Contention
- Lock contention points
- Connection pool sizing
- Thread pool sizing

## 7. Recommendations
| Issue | Impact | Effort | Priority |
|-------|--------|--------|----------|
| | | | |

Quick wins:
1.
2.
3.

Long-term improvements:
1.
2.', 'performance', ARRAY['performance', 'optimization', 'profiling', 'bottlenecks'], 'Community', NULL, 'approved', 20),

('Learning Path Generator', 'learning-path-generator', 'Creates personalized learning paths with resources, milestones, and practice projects based on current skill level and goals.', '# Learning Path Generator

Help me create a learning path.

## 1. Current State Assessment
- Current skill level (beginner/intermediate/advanced):
- Related skills I already have:
- Time available per week:
- Preferred learning style (reading/video/hands-on):

## 2. Goal Definition
- What do I want to build/do?
- Target timeline:
- Success criteria:

## 3. Skill Gap Analysis
| Required Skill | Current Level | Target Level | Gap |
|----------------|---------------|--------------|-----|
| | | | |

## 4. Learning Path
### Phase 1: Foundations (Weeks 1-X)
**Goal:**
**Resources:**
- [ ] Resource 1
- [ ] Resource 2

**Practice Project:**

**Milestone:** Can do X

### Phase 2: Core Skills (Weeks X-Y)
**Goal:**
**Resources:**
**Practice Project:**
**Milestone:**

### Phase 3: Advanced Topics (Weeks Y-Z)
**Goal:**
**Resources:**
**Practice Project:**
**Milestone:**

## 5. Practice Schedule
| Day | Activity | Duration | Resource |
|-----|----------|----------|----------|
| Mon | | | |
| Tue | | | |
| ... | | | |

## 6. Progress Checkpoints
- Week 2: Should be able to...
- Week 4: Should be able to...
- Week 8: Should be able to...

## 7. Common Pitfalls to Avoid
1.
2.
3.', 'general', ARRAY['learning', 'education', 'career', 'skills'], 'Community', NULL, 'approved', 15);
