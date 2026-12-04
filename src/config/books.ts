export type BookStatus = 'coming-soon' | 'live';

export type BookSeriesInfo = {
  name: string;
  position: number;
};

export type BookAspect = '6x9' | 'letter';

export type Book = {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  imprint: string;
  format: 'Paperback';
  category: string;
  description: string;
  bullets: string[];
  trim: string;
  interior: string;
  paper: string;
  aspect: BookAspect;
  status: BookStatus;
  series?: BookSeriesInfo;
  amazonUrl?: string;
  isbn?: string;
  coverImage?: string;
  pageCount?: number;
};

export const STOIC_COLLECTION_SERIES = 'The Stoic Collection';
export const BIG_EASY_COLORING_SERIES = 'Big Easy Coloring Books for Toddlers';

export const books: Book[] = [
  {
    id: 'stoic-foundations',
    title: 'Stoic Foundations',
    subtitle: 'A Guided Workbook on Judgment, Control, and Assent',
    author: 'UnlovedProductions',
    imprint: 'UnlovedProductions',
    format: 'Paperback',
    category: 'Guided Workbook',
    description:
      'Stoic Foundations is a guided workbook in The Stoic Collection for people who know Stoic slogans and still cannot run a method on an ordinary incident. It installs judgment, control, and assent as skills you can repeat: see the impression, separate facts from added judgments, sort what is up to you, pause before you agree, own the act, and review the day. It is not a quote anthology and not a blank journal.',
    bullets: [
      'Installs SEE → SORT → OWN → CHOOSE → REVIEW on real incidents',
      'Control Sort, Assent Pause, and evening review you can reuse later',
      'Book 1 of The Stoic Collection — the official starting point',
      'Paperback workbook, 6 × 9 inches, 124 pages, black-and-white interior',
    ],
    trim: '6 × 9 inches',
    interior: 'Black and white, no bleed',
    paper: 'White',
    aspect: '6x9',
    status: 'coming-soon',
    series: { name: STOIC_COLLECTION_SERIES, position: 1 },
    coverImage: '/books/stoic-foundations-cover.png',
    pageCount: 124,
  },
  {
    id: 'stoic-avoidance',
    title: 'Stoic Avoidance',
    subtitle: 'A Guided Workbook on Hidden Patterns and Self-Deception',
    author: 'UnlovedProductions',
    imprint: 'UnlovedProductions',
    format: 'Paperback',
    category: 'Guided Workbook',
    description:
      'Stoic Avoidance is a guided workbook in The Stoic Collection for people who avoid hard truths, repeat the same patterns, and want a method — not slogans. Using SEE → SORT → OWN → CHOOSE → REVIEW, you map avoidance, separate facts from added judgments under real pressure, and log what actually changed. This is Book 2. Book 1 (Stoic Foundations) installs the method in depth; you can start here — the Method Primer supplies what you need to work.',
    bullets: [
      'Map avoidance and self-deception without therapy cosplay',
      'Separate facts from added judgments under real pressure',
      'Signature drills you can reuse after the book ends',
      'Book 2 of The Stoic Collection — 6 × 9 paperback, 104 pages',
    ],
    trim: '6 × 9 inches',
    interior: 'Black and white, no bleed',
    paper: 'White',
    aspect: '6x9',
    status: 'coming-soon',
    series: { name: STOIC_COLLECTION_SERIES, position: 2 },
    coverImage: '/books/stoic-avoidance-cover.png',
    pageCount: 104,
  },
  {
    id: 'big-easy-coloring-book-toddlers',
    title: 'Big Easy Coloring Book for Toddlers Ages 2-5',
    subtitle:
      '100 Simple Pictures of Animals, Trucks, Foods and Everyday Things with Thick Lines for Little Hands',
    author: 'Unloved Productions',
    imprint: 'Independently published',
    format: 'Paperback',
    category: "Children's Coloring",
    description:
      '100 simple pictures. One big picture on every page. Thick lines for little hands. Animals, trucks, foods, and everyday things. No licensed characters. Original drawings made for crayons. A quiet activity book for toddlers and preschoolers at home, in the car, or waiting rooms. Paperback only — no Kindle edition.',
    bullets: [
      'Ages 2–5 · Preschool – Kindergarten',
      '100 unique easy pictures with thick closed lines',
      '8.5 × 11 inches, black-and-white interior, glossy cover',
      'Crayons first. If you use markers, slide cardboard behind the page.',
    ],
    trim: '8.5 × 11 inches',
    interior: 'Black and white, no bleed',
    paper: 'White',
    aspect: 'letter',
    status: 'live',
    series: { name: BIG_EASY_COLORING_SERIES, position: 1 },
    amazonUrl: 'https://www.amazon.com/dp/B0HN2BF2SR',
    isbn: '979-8194032211',
    coverImage: '/books/big-easy-coloring-book-toddlers-cover.png',
    pageCount: 104,
  },
  {
    id: 'big-easy-trucks-coloring-book-toddlers',
    title: 'Big Easy Trucks Coloring Book for Toddlers Ages 2-5',
    subtitle:
      '100 Simple Pictures of Dump Trucks, Diggers, Cars and Construction Vehicles with Thick Lines for Little Hands',
    author: 'Unloved Productions',
    imprint: 'Independently published',
    format: 'Paperback',
    category: "Children's Coloring",
    description:
      '100 simple trucks and construction vehicles. One big picture on every page. Thick lines for little hands. Dump trucks, diggers, cars, buses, and work machines. No licensed brands. Original drawings made for crayons. A quiet activity book for toddlers who love trucks. Paperback only — no Kindle edition.',
    bullets: [
      'Ages 2–5 · Preschool – Kindergarten',
      '100 unique easy pictures with thick closed lines',
      '8.5 × 11 inches, black-and-white interior, glossy cover',
      'Crayons first. If you use markers, slide cardboard behind the page.',
    ],
    trim: '8.5 × 11 inches',
    interior: 'Black and white, no bleed',
    paper: 'White',
    aspect: 'letter',
    status: 'live',
    series: { name: BIG_EASY_COLORING_SERIES, position: 2 },
    amazonUrl: 'https://www.amazon.com/dp/B0HN1ZV9MF',
    isbn: '979-8194565757',
    coverImage: '/books/big-easy-trucks-coloring-book-toddlers-cover.png',
    pageCount: 104,
  },
  {
    id: 'large-print-sudoku-poor-vision',
    title: 'Large Print Sudoku for Seniors with Poor Vision',
    subtitle: '40 Easy Puzzles, One Giant Grid Per Page, Blank Back Behind Every Puzzle',
    author: 'Unloved Productions',
    imprint: 'Independently published',
    format: 'Paperback',
    category: 'Puzzles',
    description:
      '40 easy puzzles. One giant grid on the page. The back of that page is blank, so the next puzzle does not show through. Solutions are full size and start after the last puzzle. A puzzle book — not a medical treatment, and not a claim to improve eyesight. Paperback only — no Kindle edition.',
    bullets: [
      '47 to 53 numbers already filled in · one solution per puzzle',
      'Large digits on cream paper, 8.5 × 11 inches',
      'Blank back behind every puzzle · full-size solutions after the set',
      'Pencil, not pen',
    ],
    trim: '8.5 × 11 inches',
    interior: 'Black and white, no bleed',
    paper: 'Cream',
    aspect: 'letter',
    status: 'live',
    amazonUrl: 'https://www.amazon.com/dp/B0HQ9ZBP9J',
    isbn: '979-8167680128',
    coverImage: '/books/large-print-sudoku-poor-vision-cover.png',
    pageCount: 124,
  },
];

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function stoicCollectionBooks(): Book[] {
  return books.filter((book) => book.series?.name === STOIC_COLLECTION_SERIES);
}

export function bigEasyColoringBooks(): Book[] {
  return books.filter((book) => book.series?.name === BIG_EASY_COLORING_SERIES);
}

export function puzzleBooks(): Book[] {
  return books.filter((book) => book.category === 'Puzzles' && !book.series);
}

export function standaloneBooks(): Book[] {
  return books.filter((book) => !book.series);
}

export function relatedBooks(id: string): Book[] {
  const current = getBookById(id);
  if (!current) {
    return [];
  }

  const others = books.filter((book) => book.id !== id);
  if (!current.series) {
    return others;
  }

  const sameSeries = others.filter((book) => book.series?.name === current.series?.name);
  const rest = others.filter((book) => book.series?.name !== current.series?.name);
  return [...sameSeries, ...rest];
}

export type BookCta = { label: string; href: string } | { label: string; href: null };

export function getBookCta(book: Book): BookCta {
  switch (book.status) {
    case 'live':
      if (book.amazonUrl) {
        return { label: 'Buy on Amazon', href: book.amazonUrl };
      }
      return { label: 'Coming soon', href: null };
    case 'coming-soon':
      return { label: 'Coming soon', href: null };
    default: {
      const _exhaustive: never = book.status;
      throw new Error(`Unhandled book status: ${_exhaustive}`);
    }
  }
}

/** Homepage teaser: live titles first (cap 3), then fill with series leads if needed. */
export function featuredHomeBooks(limit = 3): Book[] {
  const live = books.filter((book) => book.status === 'live');
  const fillers = [stoicCollectionBooks()[0], bigEasyColoringBooks()[0]].filter(
    (book): book is Book => Boolean(book),
  );
  const picked: Book[] = [];
  const seen = new Set<string>();

  for (const book of [...live, ...fillers]) {
    if (seen.has(book.id)) continue;
    seen.add(book.id);
    picked.push(book);
    if (picked.length >= limit) break;
  }

  return picked;
}
