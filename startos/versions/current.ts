import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes =
  'Shows unconfirmed transactions again on a node running Bitcoin Core 32. ' +
  'Core 32 no longer reports one field of its mempool entries that Electrs ' +
  'required, so Electrs dropped every entry and wallets saw an empty mempool: ' +
  'no unconfirmed payments and no fee estimates from it. Electrs now reads ' +
  'only the fields it uses. Bitcoin Knots nodes were not affected. ' +
  'Nothing to reindex. ' +
  'From 0.11.1:49: stop, updates and restarts can no longer be held up by a ' +
  'status check that never finishes.'

export const current = VersionInfo.of({
  version: '0.11.1:50',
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
