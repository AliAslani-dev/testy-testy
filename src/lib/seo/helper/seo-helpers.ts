import { PageType } from '../schemas';

export function getOpenGraphType(type: PageType = 'webpage'): 'website' | 'article' {
  return type === 'article' ? 'article' : 'website';
}