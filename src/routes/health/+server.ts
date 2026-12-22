// Figala's health check (figala.toml: health = "/health").
export function GET() {
	return Response.json({ ok: true });
}
