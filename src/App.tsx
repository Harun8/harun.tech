import { Routes, Route, Navigate } from 'react-router'
import { Agentation } from 'agentation'
import Home from './pages/Home'
import AskPdfs from './pages/projects/AskPdfs'
import Veya from './pages/projects/Veya'
import Billigbid from './pages/projects/Billigbid'
import Deepcast from './pages/projects/Deepcast'
import Dagensland from './pages/projects/Dagensland'
import Exifm from './pages/projects/Exifm'
import Abion from './pages/projects/Abion'
import CleverCost from './pages/projects/CleverCost'
import Tid from './pages/projects/Tid'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/askpdfs" element={<AskPdfs />} />
        <Route path="/projects/veya" element={<Veya />} />
        <Route path="/projects/billigbid" element={<Billigbid />} />
        <Route path="/projects/deepcast" element={<Deepcast />} />
        <Route path="/projects/dagensland" element={<Dagensland />} />
        <Route path="/projects/exifm" element={<Exifm />} />
        <Route path="/projects/abion" element={<Abion />} />
        <Route path="/projects/clevercost" element={<CleverCost />} />
        <Route path="/projects/tid" element={<Tid />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {import.meta.env.DEV && <Agentation endpoint="http://localhost:4747" />}
    </>
  )
}
