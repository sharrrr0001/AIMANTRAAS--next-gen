import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyExists from './components/WhyExists';
import CorporateTraining from './components/CorporateTraining';
import ClaudeCertification from './components/ClaudeCertification';
import AIBuilderProgram from './components/AIBuilderProgram';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AIBuilderProgramPremiumPage from './pages/AIBuilderProgramPremiumPage';

function Homepage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhyExists />
        <CorporateTraining />
        <ClaudeCertification />
        <AIBuilderProgram />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/ai-builder-program" element={<AIBuilderProgramPremiumPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

