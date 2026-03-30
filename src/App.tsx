import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/ui/ToastContainer';
import Shell from './components/layout/Shell';

import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import TicketDetail from './pages/TicketDetail';
import Pipeline from './pages/Pipeline';
import Board from './pages/Board';
import Agents from './pages/Agents';
import AiOPS from './pages/AiOPS';
import Inbox from './pages/Inbox';
import Routines from './pages/Routines';
import Goals from './pages/Goals';
import Costs from './pages/Costs';
import Archive from './pages/Archive';

function MainLayout() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

import { AgentProvider } from './context/AgentContext';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AgentProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/onboarding" element={<Onboarding />} />
              
              <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/ticket/:id" element={<TicketDetail />} />
                <Route path="/pipeline" element={<Pipeline />} />
                <Route path="/board" element={<Board />} />
                <Route path="/agents" element={<Agents />} />
                <Route path="/aiops" element={<AiOPS />} />
                <Route path="/inbox" element={<Inbox />} />
                <Route path="/routines" element={<Routines />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/costs" element={<Costs />} />
                <Route path="/archive" element={<Archive />} />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          <ToastContainer />
        </AgentProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
