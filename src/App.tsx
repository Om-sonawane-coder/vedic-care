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

  const renderPage = () => {
    switch (parsed.route) {
      case 'shop':
        return <ShopPage initialConcern={parsed.param} />;
      case 'product': {
        const id = Number(parsed.param);
        return <ProductDetailPage productId={Number.isNaN(id) ? 0 : id} />;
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
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf6] text-[#292929]">
      <Header currentRoute={parsed.route} />
      <main className="flex-1">{renderPage()}</main>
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
