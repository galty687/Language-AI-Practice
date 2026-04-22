import './global.css';
import { RootProvider } from 'fumadocs-ui/provider';
import { Noto_Sans_SC, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | 人工智能实践（语言智能）',
    default: '人工智能实践（语言智能）',
  },
  description:
    '北京大学软件与微电子学院研究生课程——系统讲授经典 NLP、Transformer、提示词、RAG、数据工程、大模型微调、Agent、LLM-as-Judge 与 GEO，强调原理与动手实践。',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSansSC.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider search={{ options: { type: 'static' } }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
