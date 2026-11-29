
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import DoctorProfile from "./pages/DoctorProfile";
import MainLayout from "./layouts/MainLayout";
import BookAppointment from "./pages/BookAppointment";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
                <Route path="/book-appointment" element={<BookAppointment />} />

      </Routes>
    </MainLayout>
  );
}

export default App;
