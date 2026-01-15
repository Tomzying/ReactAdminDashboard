import { ColorModeContext, useMode } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import Topbar from "./scenes/global/Topbar.jsx";
import Sidebar from "./scenes/global/Sidebar.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./scenes/dashboard/index.jsx";
import Team from "./scenes/team/index.jsx";
import Contacts from "./scenes/contacts/index.jsx";
import Invoices from "./scenes/invoices/index.jsx";
import Form from "./scenes/form/index.jsx";
import Calendar from "./scenes/calendar/index.jsx";
import FAQ from "./scenes/faq/index.jsx";
import Bar from "./scenes/bar/index.jsx";
import Pie from "./scenes/pie/index.jsx";
import Line from "./scenes/line/index.jsx";
import Geo from "./scenes/geo/index.jsx";

function App() {
  const [theme, colorMode] = useMode();

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar/>
          <main className="contain">
            <Topbar />
            <Routes>
              <Route path='/' element={<Dashboard/>}></Route>
              <Route path='/team' element={<Team/>}></Route>
              <Route path='/contacts' element={<Contacts/>}></Route>
              <Route path='/invoices' element={<Invoices/>}></Route>
              <Route path='/form' element={<Form/>}></Route>
              <Route path='/calendar' element={<Calendar/>}></Route>
              <Route path='/faq' element={<FAQ/>}></Route>
              <Route path='/bar' element={<Bar/>}></Route>
              <Route path='/pie' element={<Pie/>}></Route>
              <Route path='/line' element={<Line/>}></Route>
              <Route path='/geography' element={<Geo/>}></Route>
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;