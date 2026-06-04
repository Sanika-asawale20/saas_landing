/* ============================================================
   App.jsx — Root application component
   ============================================================ */

import './styles/globals.css';
import HomePage from './pages/HomePage';

/**
 * App is the root component.
 * All routing (if needed later) would live here.
 * Currently renders the single HomePage.
 */
const App = () => {
  return (
    <div className="app">
      {/* Skip-to-content for keyboard / screen reader accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <HomePage />
    </div>
  );
};

export default App;
