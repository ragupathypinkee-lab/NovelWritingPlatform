import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { StagePage } from './pages/StagePage';
import { PromptLibraryPage } from './pages/PromptLibraryPage';
import { PromptDetailPage } from './pages/PromptDetailPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { GuidePage } from './pages/GuidePage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/stage/:id" element={<StagePage />} />
          <Route path="/prompts" element={<PromptLibraryPage />} />
          <Route path="/prompt/:id" element={<PromptDetailPage />} />
          <Route path="/generator" element={<GeneratorPage />} />
          <Route path="/guide" element={<GuidePage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
