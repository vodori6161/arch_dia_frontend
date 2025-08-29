import React from "react";
import Sidebar from "./Sidebar";

const Dashboard = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#f9fafb", minHeight: "100vh" }}>
        {children}
      </div>
    </div>
  );
};

export default Dashboard;
