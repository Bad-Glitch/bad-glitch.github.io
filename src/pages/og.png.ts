import sharp from "sharp";

export const prerender = true;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b0d14"/>
      <stop offset="0.55" stop-color="#1a0f18"/>
      <stop offset="1" stop-color="#0a0c12"/>
    </linearGradient>
    <radialGradient id="glow" cx="72%" cy="42%" r="58%">
      <stop offset="0" stop-color="#a3243f" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#a3243f" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e11d48"/>
      <stop offset="0.6" stop-color="#ff5c7a"/>
      <stop offset="1" stop-color="#22d3ee"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="0" y="0" width="1200" height="8" fill="url(#bar)"/>
  <text x="96" y="132" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" letter-spacing="8" fill="#c9c2c8">AMR ABDEL HAMIDE</text>
  <g font-family="DejaVu Sans, Arial Black, sans-serif" font-weight="900" font-size="128" letter-spacing="8">
    <text x="104" y="312" fill="#e11d48" opacity="0.8">BAD GLITCH</text>
    <text x="112" y="306" fill="#22d3ee" opacity="0.45">BAD GLITCH</text>
    <text x="108" y="309" fill="#f5f3f4">BAD GLITCH</text>
  </g>
  <rect x="96" y="348" width="1008" height="6" fill="#0b0d14" opacity="0.9"/>
  <rect x="96" y="348" width="420" height="3" fill="#ff5c7a" opacity="0.9"/>
  <rect x="96" y="398" width="520" height="3" fill="url(#bar)"/>
  <text x="96" y="468" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" letter-spacing="4" fill="#e7e2e6">OFFENSIVE SECURITY · RED TEAMING · NOTES</text>
  <text x="96" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" fill="#9ca3af">OSCP · CRTP · eWAPTXv3 · eCPPTv3 · CySA+</text>
</svg>`;

export async function GET(): Promise<Response> {
	const png = await sharp(Buffer.from(ogSvg)).png().toBuffer();
	return new Response(new Uint8Array(png), {
		headers: {
			"Content-Type": "image/png",
			"Cache-Control": "public, max-age=31536000, immutable",
		},
	});
}
