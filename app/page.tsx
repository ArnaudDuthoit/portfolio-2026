import Portfolio from '@/components/Portfolio';
import Maintenance from '@/components/Maintenance';

export const dynamic = 'force-dynamic';

const MAINTENANCE = process.env.MAINTENANCE === 'true';

export default function Page() {
  return MAINTENANCE ? <Maintenance /> : <Portfolio />;
}
