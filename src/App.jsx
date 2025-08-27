import { Box, Container } from "@mui/material";
import { MenuBar } from "./components/MenuBar";
import { ThemeToggle } from "./components/ThemeToggle";
import { CustomThemeProvider } from "./context/ThemeContext";
import "./App.css";

function AppContent() {
  return (
    <Box className="app-container">
      <Container maxWidth="lg" className="main-container">
        <Box className="theme-toggle-wrapper">
          <ThemeToggle />
        </Box>
        <Box className="menu-wrapper">
          <MenuBar />
        </Box>
      </Container>
    </Box>
  );
}

function App() {
  return (
    <CustomThemeProvider>
      <AppContent />
    </CustomThemeProvider>
  );
}

export default App;
