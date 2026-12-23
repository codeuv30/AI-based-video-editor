import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import EditorPreview from "../components/editor-preview/EditorPreview";
import Workflow from "../components/workflow/Workflow";
import Features from "../components/feature-cards/Features";
import Pricing from "../components/pricing/Pricing";
import Footer from "../components/footer/Footer";

const LandingPage = () => (
  <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Hero />
      <EditorPreview />
      <Workflow />
      <Features />
      <Pricing />
    </main>
    <Footer />
  </>
);

export default LandingPage;
