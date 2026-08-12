import { Metadata } from 'next';
import type { SEOBuilderData } from './types';
import { MetadataBuilder } from './metadata-builder';
import { JsonLdBuilder } from './jsonld-builder';

export class SEOBuilder {
  private data: SEOBuilderData;

  constructor(data: SEOBuilderData) {
    this.data = data;
  }

  buildMetadata(): Metadata {
    const builder = new MetadataBuilder(this.data);
    return builder.build();
  }

  buildJsonLd() {
    const builder = new JsonLdBuilder(this.data);
    return builder.build();
  }
}
