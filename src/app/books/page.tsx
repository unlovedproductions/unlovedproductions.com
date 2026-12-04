import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { BookCover } from '@/components/book-cover';
import {
  books,
  bigEasyColoringBooks,
  getBookCta,
  puzzleBooks,
  stoicCollectionBooks,
} from '@/config/books';
import type { Book } from '@/config/books';
import { bookListSchema, breadcrumbSchema } from '@/lib/schema';

function BookListingRow({ book, reverse = false }: { book: Book; reverse?: boolean }) {
  const cta = getBookCta(book);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <div className={reverse ? 'md:order-2' : ''}>
        <p className="text-xs uppercase tracking-widest text-[#8B3A62] mb-4">
          {book.series
            ? `Book ${book.series.position} · ${book.category}`
            : book.category}
          {book.status === 'live' ? ' · Live on Amazon' : ''}
        </p>
        <h2 className="font-display text-4xl md:text-5xl mb-3">{book.title}</h2>
        <p className="text-[#a0a0a0] mb-6">{book.subtitle}</p>
        <p className="text-[#a0a0a0] text-lg leading-relaxed mb-8">{book.description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/books/${book.id}`}
            className="inline-flex items-center gap-2 text-[#8B3A62] font-medium hover:text-white transition-colors"
          >
            About {book.title} <ArrowRight size={16} />
          </Link>
          {cta.href ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#8B3A62] text-[#8B3A62] px-4 py-2 text-sm font-medium hover:bg-[#8B3A62] hover:text-white transition-colors"
            >
              {cta.label} <ArrowRight size={14} />
            </a>
          ) : (
            <span className="text-xs uppercase tracking-widest text-[#808080]">{cta.label}</span>
          )}
        </div>
      </div>
      <div className={`max-w-sm ${reverse ? 'md:order-1' : ''}`}>
        <BookCover book={book} />
      </div>
    </div>
  );
}

export default function BooksPage() {
  const stoic = stoicCollectionBooks();
  const coloring = bigEasyColoringBooks();
  const puzzles = puzzleBooks();
  const listSchema = bookListSchema(books);
  const crumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://unlovedproductions.com/' },
    { name: 'Books' },
  ]);

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <main className="bg-[#0a0a0a] text-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
          <p className="text-sm text-[#808080]">
            <Link href="/" className="hover:text-[#8B3A62] transition-colors">
              Home
            </Link>
            <span className="text-[#8B3A62] mx-2">/</span>
            <span>Books</span>
          </p>
        </div>

        <section className="max-w-7xl mx-auto px-6 py-12 border-b border-[#1a1a1a]">
          <h1 className="font-display text-5xl md:text-6xl mb-4">Books</h1>
          <p className="text-[#a0a0a0] max-w-2xl">
            Paperbacks from UnlovedProductions — toddler coloring and large-print puzzles live on
            Amazon; The Stoic Collection is still in the publishing pipeline.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-20">
          <p className="text-xs uppercase tracking-widest text-[#8B3A62] mb-12">
            The Stoic Collection
          </p>
          <div className="space-y-16">
            {stoic.map((book, idx) => (
              <div key={book.id}>
                {idx > 0 && <div className="border-t border-[#1a1a1a] mb-16" />}
                <BookListingRow book={book} reverse={idx % 2 === 1} />
              </div>
            ))}
          </div>
        </section>

        {coloring.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-20 border-t border-[#1a1a1a]">
            <p className="text-xs uppercase tracking-widest text-[#8B3A62] mb-12">
              Big Easy Coloring Books for Toddlers
            </p>
            <div className="space-y-16">
              {coloring.map((book, idx) => (
                <div key={book.id}>
                  {idx > 0 && <div className="border-t border-[#1a1a1a] mb-16" />}
                  <BookListingRow book={book} reverse={idx % 2 === 1} />
                </div>
              ))}
            </div>
          </section>
        )}

        {puzzles.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-20 border-t border-[#1a1a1a]">
            <p className="text-xs uppercase tracking-widest text-[#8B3A62] mb-12">Puzzles</p>
            <div className="space-y-16">
              {puzzles.map((book, idx) => (
                <div key={book.id}>
                  {idx > 0 && <div className="border-t border-[#1a1a1a] mb-16" />}
                  <BookListingRow book={book} reverse={idx % 2 === 1} />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
