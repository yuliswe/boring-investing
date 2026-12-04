import type { Metadata } from 'next';
import { getStock } from '@/lib/stocks';
import { SonyPage } from '@/companies/SONY/SonyPage';

const stock = getStock('SONY')!;

export const metadata: Metadata = {
  title: `${stock.symbol} — ${stock.name}`,
  description: stock.summary,
};

export default function Page() {
  return <SonyPage />;
}
