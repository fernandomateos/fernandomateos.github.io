import { ConsultingPage, consultingMetadata } from '@/components/ConsultingPage';

export const metadata = consultingMetadata('en', 'biodiversity');

export default function Page() {
  return <ConsultingPage lang="en" topic="biodiversity" />;
}
