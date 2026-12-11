import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Colonialism } from './pages/Colonialism'
import { Game } from './pages/Game'
import { Home } from './pages/Home'
import { Kenya } from './pages/Kenya'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { PrinceGeorges } from './pages/PrinceGeorges'
import { WorksCited } from './pages/WorksCited'
import { placeholders } from './site'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="kenya" element={<Kenya />} />
          <Route path="colonialism-and-ai" element={<Colonialism />} />
          <Route path="history" element={<Navigate to="/colonialism-and-ai" replace />} />
          <Route path="prince-georges" element={<PrinceGeorges />} />
          <Route path="game" element={<Game />} />
          <Route path="works-cited" element={<WorksCited />} />
          <Route path="resources" element={<Navigate to="/works-cited" replace />} />
          {placeholders
            .filter(
              (page) =>
                !['kenya', 'resources', 'history', 'prince-georges', 'game'].includes(page.path),
            )
            .map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={
                  <PlaceholderPage kicker={page.kicker} title={page.title} lede={page.lede} />
                }
              />
            ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
