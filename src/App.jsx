// import { useState } from "react";
import "./App.css";

// import Button from "./components/button";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Details from "./components/Details";

function App() {
  return (
    <>
      <Header />
      <main>
        <Details></Details>
      </main>

      <Footer />
    </>
  );
}

export default App;
