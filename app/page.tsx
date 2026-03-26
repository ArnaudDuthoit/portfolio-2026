import Portfolio from '@/components/Portfolio';
import Maintenance from '@/components/Maintenance';

const MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE === 'true';

export default function Page() {
  return MAINTENANCE ? <Maintenance /> : <Portfolio />;
}
