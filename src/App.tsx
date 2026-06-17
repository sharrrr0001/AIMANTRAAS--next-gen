import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyExists from './components/WhyExists';
import ThreePathways from './components/ThreePathways';
import CorporateTraining from './components/CorporateTraining';
import ClaudeCertification from './components/ClaudeCertification';
import AIBuilderProgram from './components/AIBuilderProgram';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhyExists />
        <ThreePathways />
        <CorporateTraining />
        <ClaudeCertification />
        <AIBuilderProgram />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
