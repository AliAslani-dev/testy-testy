import { SITE } from '../constants';
import { PageType } from '../schemas';

export function getFullTitle(title: string): string {
  if (!title) return SITE.title.default;
  return `${title} | ${SITE.name}`;
}
export function getOpenGraphType(type: PageType = 'webpage'): 'website' | 'article' {
  return type === 'article' ? 'article' : 'website';
}
