import { BrowserRouter, Routes, Route } from "react-router-dom";
import MembershipPlan from "./pages/MembershipPlan";
import PaymentForm from "./pages/PaymentForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MembershipPlan />} />
        <Route path="/buy/:planId" element={<PaymentForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;