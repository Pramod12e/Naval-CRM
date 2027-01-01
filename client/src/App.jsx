import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import BusinessDashboard from './pages/BusinessDashboard.jsx';
import Leads from './pages/Leads.jsx';
import AddLead from './pages/AddLead.jsx';
import LeadDetails from './pages/LeadDetails.jsx';


function Page({ title }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="mt-2 text-slate-500">
        This page will be built next.
      </p>
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/business-dashboard"
          element={<BusinessDashboard />}
        />

        <Route path="/leads" element={<Leads />} />
        <Route path="/leads/new" element={<AddLead />} />
        <Route path="/leads/:id" element={<LeadDetails />} />
        <Route path="/clients" element={<Page title="Clients" />} />
        <Route path="/pipeline" element={<Page title="Pipeline" />} />
        <Route path="/quotations" element={<Page title="Quotations" />} />
        <Route path="/activities" element={<Page title="Activities" />} />
        <Route path="/meetings" element={<Page title="Meetings" />} />
        <Route path="/reports" element={<Page title="Reports" />} />
        
        <Route
          path="/notifications"
          element={<Page title="Notifications" />}
        />
        <Route path="/users" element={<Page title="Users" />} />
        <Route path="/settings" element={<Page title="Settings" />} />
      </Route>
    </Routes>
  );
}

export default App;