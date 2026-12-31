import { HashRouter } from 'react-router'
import AppShell from './features/shell/AppShell'

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  )
}
