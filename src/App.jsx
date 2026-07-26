import React from 'react';
import Hero from './components/Hero/Hero';
import WeddingDetails from './components/WeddingDetails/WeddingDetails';
import Countdown from './components/Countdown/Countdown';
import Venue from './components/Venue/Venue';
import ClosingCard from './components/ClosingCard/ClosingCard';
import './styles/global.css';
import './styles/animations.css';

export function App() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: 'var(--color-maroon-dark)', overflowX: 'hidden' }}>
      {/* 1. Refined Hero Section (Compact height, Parents Details, No Scroll Text) */}
      <Hero />

      {/* 2. Condensed Wedding Details (3 Columns + Reception) */}
      <WeddingDetails />

      {/* 3. Compact Typographic Countdown */}
      <Countdown />

      {/* 4. Refined Venue Card (J Convention) */}
      <Venue />

      {/* 5. Handcrafted Royal Closing Card & Family Blessings */}
      <ClosingCard />
    </main>
  );
}

export default App;
