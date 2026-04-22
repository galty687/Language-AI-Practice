import { docs } from '@/.source';
import { loader } from 'fumadocs-core/source';

// Workaround: fumadocs-mdx@11 returns files as a function,
// but fumadocs-core@15 expects a plain array
const mdxSource = docs.toFumadocsSource();
const files = (mdxSource as any).files;
const resolvedFiles = typeof files === 'function' ? files() : files;

export const source = loader({
  baseUrl: '/docs',
  source: { files: resolvedFiles },
});
