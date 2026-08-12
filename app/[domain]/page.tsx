import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProviders } from '@/api/public/service';
import WholesalerClient from '@/components/wholesaler/WholesalerClient';

interface Props {
  params: Promise<{
    domain: string;
  }>;
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { domain } = await params;
  const providers = await getProviders();
  const provider = providers?.find((p) => p.domain === domain);

  if (!provider) return { title: 'بنکداری یافت نشد' };

  return {
    title: `بنکداری ${provider.bucketName} | ${provider.fullName}`,
    description: provider.description,
  };
}

export default async function Page({ params }: Props) {
  const { domain } = await params;
  const providers = await getProviders();

  const provider = providers?.find((p) => p.domain.toLowerCase() === domain.toLowerCase());

  if (!provider) notFound();

  return <WholesalerClient provider={provider} domain={domain} />;
}
