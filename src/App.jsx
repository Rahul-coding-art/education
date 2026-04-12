import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./component/header/Header";
import Home from "./pages/home/Home";
import Footer from "./component/footer/footer";
import CoursesPage from "./pages/courses/CoursesPage";
import CoursesDetail from "./pages/courses/CoursesDetail";
import ScrollToTop from "./component/ScrollToTop";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CoursesDetail />} />
      </Routes>
      <Footer />

      <ScrollToTop />
    </>
  );
}

export default App;
