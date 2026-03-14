import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Calendar from "./screens/Calendar.jsx";
import Graph from "./screens/Graph.jsx";
import "/src/App.css";

function App() {
    return (
        <div className="app">
            <Router>
                <Routes>
                    <Route path="/" element={<Graph />} />
                    <Route path="/calendar" element={<Calendar />} />
                </Routes>
            </Router>
        </div>
    )
}

export default App;