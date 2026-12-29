import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { useTasks } from "./hooks/useTasks";
import { useTheme } from "./context/ThemeContext";
import TasksPage from "./pages/TasksPage";
import TaskPage from "./pages/TaskPage";
import TestPage from "./pages/TestPage";
import StatsPage from "./pages/StatsPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import Timer from "./components/Timer";
import PosterPage from "./pages/PosterPage";
import MindMapPage from "./pages/MindMapPage";

export default function App() {
  const { tasks, loading, error } = useTasks();
  const { theme, toggleTheme } = useTheme();

  const navStyle = ({ isActive }) => ({
    fontWeight: isActive ? "700" : "400",
    textDecoration: isActive ? "underline" : "none",
  });

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <header className="site-header">
        <div className="brand">
          <div className="brand-title">
            Тепловые явления<small>Кривошеев Святослав</small>
          </div>
        </div>
        <nav aria-label="Основная навигация">
          <ul>
            <li><NavLink to="/" end style={navStyle}>Задачи</NavLink></li>
            <li><NavLink to="/test" style={navStyle}>Контрольная</NavLink></li>
            <li><NavLink to="/stats" style={navStyle}>Результаты</NavLink></li>
            <li><NavLink to="/about" style={navStyle}>О проекте</NavLink></li>
            <li><NavLink to="/poster" style={navStyle}>Плакат</NavLink></li>
            <li><NavLink to="/mindmap" style={navStyle}>Карта темы</NavLink></li>

            <li>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)", padding: ".25rem .6rem" }}
                onClick={toggleTheme}
              >
                {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="content">
        <div className="masthead">
          <div className="kicker">Практикум · 8 класс · React SPA</div>
          <h1>Тепловые явления</h1>
          <p>Время сессии: <Timer /></p>
        </div>

        <Routes>
          <Route path="/" element={<TasksPage tasks={tasks} loading={loading} error={error} />} />
          <Route path="/task/:id" element={<TaskPage tasks={tasks} loading={loading} error={error} />} />
          <Route path="/test" element={<TestPage tasks={tasks} loading={loading} />} />
          <Route path="/stats" element={<StatsPage tasks={tasks} loading={loading} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/poster" element={<PosterPage />} />
          <Route path="/mindmap" element={<MindMapPage />} />
          <Route path="*" element={<NotFoundPage />} />
          

        </Routes>
      </main>

      <footer className="site-footer">
        <p>© 2026 · Кривошеев Святослав · Тепловые явления</p>
      </footer>
    </BrowserRouter>
  );
}
