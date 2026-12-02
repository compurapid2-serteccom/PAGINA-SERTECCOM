import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {CatalogSection} from './components/CatalogSection';
import {ContactLocationSection} from './components/ContactLocationSection';
import {Footer} from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('');

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-circuit-light text-slate-900">
      <Navbar onRequestQuote={() => scrollToContact()} />
      <main className="flex-1">
        <HeroSection onRequestQuote={() => scrollToContact()} />
        <ServicesSection onSelectTopic={(topic) => scrollToContact(topic)} />
        <CatalogSection onSelectPart={(part) => scrollToContact(part)} />
        <ContactLocationSection selectedTopic={selectedTopic} />
      </main>
      <Footer />
    </div>
  );
}
