import { ConsultingPage, consultingMetadata } from '@/components/ConsultingPage';

export const metadata = consultingMetadata('es', 'data');

export default function Page() {
  return <ConsultingPage lang="es" topic="data" />;
}
