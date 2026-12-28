import { ConsultingHub, consultingMetadata } from '@/components/ConsultingPage';

export const metadata = consultingMetadata('en', 'hub');

export default function Page() {
  return <ConsultingHub lang="en" />;
}
