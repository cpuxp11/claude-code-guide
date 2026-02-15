import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { TutorialPage } from './pages/TutorialPage'

function App() {
  return (
    <BrowserRouter basename="/claude-code-guide">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/course/:courseId" element={<TutorialPage />} />
        <Route path="/course/:courseId/:stepIndex" element={<TutorialPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
