import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import CreateAccount from "./pages/CreateAccount";
import SignIn from "./pages/SignIn";
import AccountSettings from "./pages/AccountSettings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/home" element={<AccountSettings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;