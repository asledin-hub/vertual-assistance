/**
 * Data access seam (mock-only for now).
 *
 * UI/server code should prefer importing from "@/lib/data" so the mock
 * implementation can be swapped for real DB queries later without rewiring
 * components.
 */
export { getCompany, getUser, getUsers } from "@/lib/mock/user";
export { getMockData, type MockData } from "@/lib/mock";
