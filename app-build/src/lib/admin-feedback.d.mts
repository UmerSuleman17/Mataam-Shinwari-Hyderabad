export function authorize(header: string | null, password: string): boolean;
export function escapeHtml(value: unknown): string;
export function createSession(password: string, now?: number): string;
export function authorizeSession(cookies: string | null, password: string, now?: number): boolean;
export function sameOrigin(request: Request): boolean;
