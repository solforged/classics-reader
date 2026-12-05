// Merge rule for learner state synced between devices: word statuses (`vocab.status`, timed by `status_at`)
// and grammar statuses (`grammar.status`, timed by `updated_at`, with New kept as a status-0 row).

/** A status a learner chose for a word or grammar feature, and when they chose it (ms since epoch). */
export interface StatusChoice {
  status: number;
  at: number;
}

/**
 * Whether `incoming` replaces `current`, the choice held for the same word or feature (null when none was ever
 * chosen, e.g. a word only looked up). The later choice wins; at equal times the higher status does, so every
 * device and the server settle on the same one whichever order they see the two in.
 */
export function supersedes(incoming: StatusChoice, current: StatusChoice | null): boolean {
  if (!current) return true;
  return incoming.at !== current.at ? incoming.at > current.at : incoming.status > current.status;
}
