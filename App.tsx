import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PopupContact from './components/PopupContact';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import ThankYou from './pages/ThankYou';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  const [path, setPath] = useState(window.location.hash);

  const handleHashChange = useCallback(() => {
    setPath(window.location.hash);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', handleHashChange);
    // Initial load handling
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    handleHashChange();
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [handleHashChange]);

  const navigate = (newPath: string) => {
    window.location.hash = newPath;
  };

  const renderPage = () => {
    const serviceIdMatch = path.match(/^#\/services\/(.+)$/);
    if (serviceIdMatch) {
      return <ServiceDetail serviceId={serviceIdMatch[1]} navigate={navigate} />;
    }

    switch (path) {
      case '#/':
        return <Home navigate={navigate} />;
      case '#/services':
        return <Services navigate={navigate} />;
      case '#/contact':
        return <Contact navigate={navigate} />;
      case '#/thankyou':
        return <ThankYou navigate={navigate} />;
      default:
        return <NotFound navigate={navigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <PopupContact navigate={navigate} />
    </div>
  );
};

export default App;