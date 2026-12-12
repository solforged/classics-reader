import { createAccount, deleteAccount, type SyncContext } from "../../server/sync";

export const onRequestPost = ({ request, env }: SyncContext) => createAccount(env.SYNC_DB, request, Date.now());
export const onRequestDelete = ({ request, env }: SyncContext) => deleteAccount(env.SYNC_DB, request);
