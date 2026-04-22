import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Steps, Step } from 'fumadocs-ui/components/steps';
import { Tabs, Tab } from 'fumadocs-ui/components/tabs';
import { Mermaid } from '@/components/mermaid';

export function getMDXComponents(components?: Record<string, any>): Record<string, any> {
  return {
    ...defaultMdxComponents,
    Steps,
    Step,
    Tabs,
    Tab,
    Mermaid,
    ...components,
  };
}

export function useMDXComponents(components?: Record<string, any>): Record<string, any> {
  return getMDXComponents(components);
}
