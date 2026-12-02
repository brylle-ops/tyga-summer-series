/**
 * Feature switches.
 *
 * SINGLET_ENABLED: the optional $15 Summer Series singlet (shop, checkout, Square payment, admin orders).
 * Off while the series is free to join. All singlet code, tables and Square setup are kept, so turning it back on
 * is a one-word change: set this to true, run `npm test && npm run build`, then push. See RESTORE-SINGLET.md.
 */
export const SINGLET_ENABLED = false;
