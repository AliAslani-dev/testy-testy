// app/stores/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getProviders,
  getProviderFrames,
  getFrameCategories,
  getFrameGenderCategories,
  getFrameCarats,
} from '@/api/public/service';
import WholesalerClient from '@/components/landing/shops/single';
import { WholesalerData } from '@/components/landing/shops/single/types';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const providers = await getProviders();
  const provider = providers?.find((p) => p.domain === slug);

  if (!provider) {
    return {
      title: 'بنکداری طلا یافت نشد | بانک طلا',
      description: 'بنکداری مورد نظر در بانک طلا یافت نشد.',
    };
  }

  // تولید کلمات کلیدی بر اساس اطلاعات بنکداری
  const keywords = [
    provider.bucketName,
    provider.fullName,
    'بنکداری طلا',
    'خرید طلا',
    'فروش طلا',
    'طلا و جواهر',
    'سکه طلا',
    'مشتری طلا',
    'عمده‌فروشی طلا',
    'قیمت طلا',
    'خرید عمده طلا',
    'جواهرات',
    'طلا آب شده',
    'شمش طلا',
    ...(provider.city
      ? [`${provider.city}`, `طلا در ${provider.city}`, `بنکداری ${provider.city}`]
      : []),
  ]
    .filter(Boolean)
    .join('، ');

  // تولید توضیحات غنی‌تر برای بنکداری طلا
  const description =
    provider.description ||
    `بنکداری ${provider.fullName} با برند ${provider.bucketName} در زمینه خرید و فروش عمده طلا، سکه، جواهرات و شمش طلا فعالیت دارد. ${provider.city ? `واقع در ${provider.city}` : ''} با بهترین قیمت‌ها و ضمانت اصالت.`;

  // تولید عنوان سئو شده برای بنکداری
  const title = ` ${provider.bucketName} | ${provider.fullName} | بنکداری طلا و جواهر در ${provider.city || 'ایران'} | خرید و فروش عمده طلا`;

  const pagePath = `/stores/${slug}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pagePath,
    },
    openGraph: {
      title: `${provider.bucketName} | بنکداری طلا و جواهر | خرید عمده طلا`,
      description: description.slice(0, 200),
      url: pagePath,
      siteName: 'بانک طلا',
      type: 'website',
      locale: 'fa_IR',
      images: [
        {
          url: provider.logo,
          width: 1200,
          height: 630,
          alt: `لوگوی بنکداری ${provider.bucketName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${provider.bucketName} | بنکداری طلا و جواهر`,
      description: description.slice(0, 200),
      images: [provider.logo],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    other: {
      'store:name': provider.bucketName,
      'store:owner': provider.fullName,
      ...(provider.mobile && { 'store:phone': provider.mobile }),
      ...(provider.address && { 'store:address': provider.address }),
      ...(provider.city && { 'store:city': provider.city }),
      'store:type': 'gold_brokerage',
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const providers = await getProviders();

  const provider = providers?.find((p) => p.domain.toLowerCase() === slug.toLowerCase());

  if (!provider) notFound();

  // گرفتن دیتای محصولات از سرور
  let initialData: WholesalerData = {
    frames: [],
    categories: [],
    genders: [],
    carats: [],
  };

  try {
    const [fRes, cRes, gRes, crRes] = await Promise.all([
      getProviderFrames(slug),
      getFrameCategories(),
      getFrameGenderCategories(),
      getFrameCarats(),
    ]);
    initialData = {
      frames: fRes || [],
      categories: cRes || [],
      genders: gRes || [],
      carats: crRes || [],
    };
  } catch (error) {
    console.error('Error fetching vitrine data on server:', error);
  }

  return <WholesalerClient provider={provider} domain={slug} initialData={initialData} />;
}
