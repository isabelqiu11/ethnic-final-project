import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { placeholders } from './site'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {placeholders.map((page) => (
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
