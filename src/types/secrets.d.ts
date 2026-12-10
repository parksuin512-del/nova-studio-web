// Cloudflare 대시보드에서 Secret 으로 넣는 값 (wrangler types 가 자동으로 만들지 못하는 항목)
interface CloudflareEnv {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
}
