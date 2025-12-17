import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import AuthWrapper from "./components/AuthWrapper";
import MainApp from "./components/MainApp";

export default function App() {
  return (
    <AuthProvider>
      <AuthWrapper>
        <MainApp />
      </AuthWrapper>
    </AuthProvider>
  );
}