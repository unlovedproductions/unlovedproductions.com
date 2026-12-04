import type { Metadata } from 'next';
import { generateMetadata as buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Books',
  description:
    'Paperbacks from UnlovedProductions — Big Easy toddler coloring and large-print sudoku live on Amazon; The Stoic Collection still in the pipeline.',
  path: '/books',
  keywords: [
    'books',
    'KDP',
    'The Stoic Collection',
    'Stoic Avoidance',
    'coloring book',
    'toddler trucks coloring',
    'large print sudoku',
    'UnlovedProductions',
  ],
});

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
