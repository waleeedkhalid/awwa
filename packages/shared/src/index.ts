// Shared types, schemas and API contract used by every client.
// Rule: only add fields; never remove or change meaning (old app versions stay in the wild).
export const APP_NAME = "AWWA";

export type { Database, Json } from "./database.types";
