import { useEffect, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StoryPage } from './pages/StoryPage';
import { IngredientsPage } from './pages/IngredientsPage';
import { QuizPage } from './pages/QuizPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PRODUCTS } from './data/storeData';

interface ParsedRoute {
  route: string;
  param?: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { route: 'home' };
  }
  const [route, ...rest] = cleaned.split('/');
  return {
    route,
    param: rest.length > 0 ? decodeURIComponent(rest.join('/')) : undefined,
  };
}

function AppShell() {
  const [parsed, setParsed] = useState<ParsedRoute>(() =>
    parseHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setParsed(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    switch (parsed.route) {
      case 'home':
        document.title = 'Vedic Care — Ayurvedic Haircare';
        break;
      case 'shop':
        document.title = parsed.param
          ? `Shop ${parsed.param} — Vedic Care`
          : 'Shop Ayurvedic Haircare — Vedic Care';
        break;
      case 'product': {
        const id = Number(parsed.param);
        const product = PRODUCTS.find((p) => p.id === id);
        document.title = product
          ? `${product.name} — Vedic Care`
          : 'Product Not Found — Vedic Care';
        break;
      }
      case 'story':
        document.title = 'Our Story — Vedic Care';
        break;
      case 'ingredients':
        document.title = 'Ingredients — Vedic Care';
        break;
      case 'quiz':
        document.title = 'Hair Quiz — Vedic Care';
        break;
      case 'contact':
        document.title = 'Contact & FAQs — Vedic Care';
        break;
      case 'cart':
        document.title = 'Your Shopping Bag — Vedic Care';
        break;
      default:
        document.title = 'Page Not Found — Vedic Care';
        break;
    }
  }, [parsed]);

  const renderPage = () => {
    switch (parsed.route) {
      case 'shop':
        return <ShopPage initialConcern={parsed.param} />;
      case 'product': {
        const id = Number(parsed.param);
        const exists = !Number.isNaN(id) && PRODUCTS.some((p) => p.id === id);
        return exists ? <ProductDetailPage productId={id} /> : <NotFoundPage />;
      }
      case 'story':
        return <StoryPage />;
      case 'ingredients':
        return <IngredientsPage />;
      case 'quiz':
        return <QuizPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      case 'home':
        return <HomePage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf6] text-[#292929]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#1f3d2b] focus:text-[#f8f5ee] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.08em]"
      >
        Skip to main content
      </a>
      <Header currentRoute={parsed.route} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <Modals />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
