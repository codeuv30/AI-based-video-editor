import React from 'react'
import Hero from '../components/Hero'
import EditorPreview from '../components/EditorPreview'
import Workflow from '../components/Workflow'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import "../stylesheets/styles.css"

const LandingPage = () => (
  <div className="landing">
    <main className="landing__main">
      <Hero />
      <EditorPreview />
      <Workflow />
      <Features />
      <Pricing />
    </main>
  </div>
)

export default LandingPage