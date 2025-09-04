import React from "react";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const Dashboard = ({ children }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Main row: sidebar + content */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div
          style={{
            flexShrink: 0,
            width: "250px",
            background: "#ffffffff",
            color: "#fff",
            height: "100%"
          }}
        >
          <Sidebar />
        </div>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            background: "#f9fafb",
            padding: "20px",
            paddingBottom: "90px"
          }}
        >
          {children}
        </div>
      </div>

      {/* Footer full width */}
      <Footer />
    </div>
  );
};

export default Dashboard;