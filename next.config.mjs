import { fileURLToPath } from 'node:url';
export default { output: 'export', images: { unoptimized: true }, trailingSlash: true, turbopack: {root:fileURLToPath(new URL('.',import.meta.url))} };
