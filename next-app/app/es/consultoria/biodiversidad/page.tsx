import { ConsultingPage, consultingMetadata } from '@/components/ConsultingPage';

export const metadata = consultingMetadata('es', 'biodiversity');

export default function Page() {
  return <ConsultingPage lang="es" topic="biodiversity" />;
}
