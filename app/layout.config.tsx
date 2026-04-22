import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: '人工智能实践（语言智能）',
  },
  links: [
    {
      text: '课程内容',
      url: '/docs',
      active: 'nested-url',
    },
    {
      text: '资源',
      url: '/docs/resources',
      active: 'nested-url',
    },
    {
      text: '评分',
      url: '/docs/grading',
      active: 'url',
    },
  ],
  githubUrl: 'https://github.com/zhijungao/Language-AI-Practice',
};
