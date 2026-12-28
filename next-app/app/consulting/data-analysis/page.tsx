import { ConsultingPage, consultingMetadata } from '@/components/ConsultingPage';

export const metadata = consultingMetadata('en', 'data');

export default function Page() {
  return <ConsultingPage lang="en" topic="data" />;
}
