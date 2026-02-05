import { useState } from 'react';
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeScreen from "./components/HomeScreen";
import DetailScreen from "./components/DetailScreen";
import ProjectCreateScreen from "./components/ProjectCreateScreen";

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const handleProjectSelect = (id) => {
    setSelectedProjectId(id);
    setCurrentScreen('detail');
  };

  const handleCreateClick = () => {
    setCurrentScreen('create');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedProjectId(null);
  };

  return (
    <div>
      <Header onHomeClick={handleBackToHome} />
      <main>
        {currentScreen === 'home' && (
          <HomeScreen 
            onProjectSelect={handleProjectSelect}
            onCreateClick={handleCreateClick}
          />
        )}
        {currentScreen === 'detail' && (
          <div>
            <DetailScreen projectId={selectedProjectId} />
            <div className="text-center py-3">
              <button 
                className="btn btn-secondary"
                onClick={handleBackToHome}
              >
                ← Back to Projects
              </button>
            </div>
          </div>
        )}
        {currentScreen === 'create' && (
          <div>
            <ProjectCreateScreen />
            <div className="text-center py-3">
              <button 
                className="btn btn-secondary"
                onClick={handleBackToHome}
              >
                ← Back to Projects
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
