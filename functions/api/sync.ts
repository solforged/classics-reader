import { sync, type SyncContext } from "../../server/sync";

export const onRequestPost = ({ request, env }: SyncContext) => sync(env.SYNC_DB, request, Date.now());
