/**
 * Provider registry — single source of truth for every supported provider.
 * Each provider lives in its own file in this directory; this index just
 * aggregates them and exposes lookup helpers used by:
 *
 *   - apps/backend/src/auth/keyResolution.ts (resolves keys via the registry)
 *   - apps/backend/src/http/routes/providers.ts (lists providers via /api/v1/providers)
 *   - apps/ui/src/components/settings/providers-section.tsx (renders Settings UI)
 *
 * Adding a provider = create a new file here + import + push into PROVIDERS.
 * No other file in the codebase needs to change.
 */

import type { ProviderDefinition } from "./types"
import { lmstudio } from "./lmstudio"

// Order shapes the Settings UI. Only free/local providers are kept
// (paid API-key providers and subscription CLI tools are disabled).
export const PROVIDERS: readonly ProviderDefinition[] = [
  lmstudio,
]

const BY_ID: ReadonlyMap<string, ProviderDefinition> = new Map(
  PROVIDERS.map((p) => [p.id, p])
)

export function getProvider(id: string): ProviderDefinition | undefined {
  return BY_ID.get(id)
}

export function listProviders(): readonly ProviderDefinition[] {
  return PROVIDERS
}

export type {
  ProviderDefinition,
  AuthMethod,
  AuthPrompt,
  ResolvedApiKey,
  KeySource,
} from "./types"
export { resolveProviderApiKey } from "./types"
