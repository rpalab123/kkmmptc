import React from "react";
import Main from "../components/Main";
import NavBar from "../components/nav";
import Footer from "../components/Footer";
function MainLayout() {
  return (
    <div style={{
      minHeight: '100vh',        
      display: 'flex',           
      flexDirection: 'column', 
      Width: '100vh'  
    }}>
        <NavBar/>
        <Main/>
        <Footer/>

    </div>
  );
}

export default MainLayout;
