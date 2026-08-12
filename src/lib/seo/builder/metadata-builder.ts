import { Metadata } from 'next';
import { SITE, IMAGES } from '../constants';
import { CONTENT_CATEGORIES } from '../configs';
import { SEOBuilderData } from './types';
import { getOpenGraphType } from '../helper/seo-helpers';
import {
  getFinalUrl,
  getFinalImage,
  getFinalTitle,
  getFinalKeywords,
  shouldIndex,
  shouldFollow,
} from './utils/helpers';

export class MetadataBuilder {
  private data: SEOBuilderData;

  constructor(data: SEOBuilderData) {
    this.data = data;
  }

  build(): Metadata {
    const { description, type = 'static' } = this.data;

    const url = getFinalUrl(this.data);
    const image = getFinalImage(this.data);
    const title = getFinalTitle(this.data);
    const keywords = this.getFinalKeywordsWithCategory();
    const index = shouldIndex(this.data);
    const follow = shouldFollow(this.data);

    const metadata: Metadata = {
      title,
      description,
      alternates: {
        canonical: url,
        languages: { 'fa-IR': url },
      },
      openGraph: {
        title,
        description,
        url,
        siteName: SITE.name,
        type: getOpenGraphType(this.data.type),
        images: [
          {
            url: image,
            alt: title,
            width: IMAGES.default.width,
            height: IMAGES.default.height,
          },
        ],
        locale: SITE.locale,
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [image],
      },
      robots: {
        index,
        follow,
        googleBot: {
          index,
          follow,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      },
      keywords,
    };

    this.addTypeSpecificMetadata(metadata);
    return metadata;
  }

  private getFinalKeywordsWithCategory(): string | undefined {
    const baseKeywords = getFinalKeywords(this.data);

    if (this.data.category) {
      const categoryData = CONTENT_CATEGORIES[this.data.category];
      if (categoryData) {
        const categoryKeywords = categoryData.keywords.join(', ');

        if (baseKeywords) {
          return `${baseKeywords}, ${categoryKeywords}`;
        }

        return categoryKeywords;
      }
    }

    return baseKeywords;
  }

  private addTypeSpecificMetadata(metadata: Metadata): void {
    switch (this.data.type) {
      case 'product':
        (metadata as any).other = {
          'product:price': this.data.price || '0',
          'product:currency': 'IRR',
          'product:availability': 'in_stock',
        };
        break;

      case 'article':
        if (this.data.publishedTime && this.data.author) {
          (metadata as any).openGraph = {
            ...metadata.openGraph,
            type: 'article',
            publishedTime: this.data.publishedTime,
            modifiedTime: this.data.modifiedTime || this.data.publishedTime,
            authors: [this.data.author],
            tags: this.data.tags,
          };
        }
        break;
    }
  }
}
