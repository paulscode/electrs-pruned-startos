import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes =
  'Survives the node pruning blocks while Electrs is reading them. On a small ' +
  'prune target the node could discard a block between Electrs checking what ' +
  'it still holds and asking for it, and the node answers that with silence, ' +
  'so indexing either stalled for good or stopped with "got unexpected block". ' +
  'Electrs now notices the gap and fetches those blocks the way it fetches ' +
  'any pruned block. ' +
  'A wallet that disconnects in the middle of a slow lookup no longer holds ' +
  'up every other wallet and the indexer until that lookup finishes, and ' +
  'stopping the service no longer waits for one either. ' +
  'An archival pruned-block helper whose chain ends below this node\'s prune ' +
  'height, such as a SHA256 node helping a BLAKE2b one, is now used for the ' +
  'blocks it does have instead of being refused. ' +
  'Nothing to reindex. ' +
  'From 0.11.1:50: shows unconfirmed transactions again on a node running ' +
  'Bitcoin Core 32.'

export const current = VersionInfo.of({
  version: '0.11.1:51',
  releaseNotes: {
    en_US: notes,
    es_ES: notes,
    de_DE: notes,
    pl_PL: notes,
    fr_FR: notes,
  },
  migrations: {
    // Nothing to migrate: nothing on disk changes.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
