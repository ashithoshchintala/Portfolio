import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import MotionEffects from './components/MotionEffects';

// Below-the-fold sections load in a separate chunk so the hero paints first.
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Publications = lazy(() => import('./components/Publications'));
const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main" tabIndex={-1}><Hero /><Suspense fallback={null}><Projects /><Experience /><Publications /><About /><Contact /></Suspense></main><Footer /><MotionEffects /></>;
}
