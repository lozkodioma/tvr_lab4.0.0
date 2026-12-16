import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactsPage from "./pages/ContactsPage";
import NewContactPage from "./pages/NewContactPage";
import ContactDetailsPage from "./pages/ContactDetailsPage";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-layout">
        <Header />

        <main className="container app-main">
          <Routes>
            <Route path="/" element={<ContactsPage />} />
            <Route path="/contacts/new" element={<NewContactPage />} />
            <Route path="/contacts/:id" element={<ContactDetailsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
