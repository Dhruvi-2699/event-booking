import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import EventCarousel from "./components/home/EventCarousel";
import HighDemandEvents from "./components/home/HighDemandEvents";
import AllEvents from "./components/home/AllEvents";
import SuccessfulEvents from "./components/home/SuccessfulEvents";
import AuthRoutes from "./routes/AuthRoutes";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <AuthRoutes />
          <EventCarousel />
          <HighDemandEvents />
          <AllEvents />
          <SuccessfulEvents />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
