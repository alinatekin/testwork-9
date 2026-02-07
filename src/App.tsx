import { Container, Typography } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import AppToolbar from "./components/AppToolbar/AppToolbar";
import Categories from "./containers/Categories/Categories";
import Home from "./containers/Home/Home";

const App = () => {

  return (
      <>
        <header>
          <AppToolbar/>
        </header>
        <main>
          <Container maxWidth="lg">
            <Routes>
              <Route path="/" element={<Home />}/>
              <Route path="/categories" element={<Categories/>}/>
              <Route path="*" element={<Typography variant="h4">Not found</Typography>}/>
            </Routes>
          </Container>
        </main>
      </>
  )
};

export default App
