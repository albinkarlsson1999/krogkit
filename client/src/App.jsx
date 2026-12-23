import { useEffect, useState } from "react";
import { fetchMenu, fetchColors, fetchInformation } from "./api.js";
import Menu from "./components/Menu.jsx";

const SLUG = "pizzeria";

export default function App() {
  const [menu, setMenu] = useState(null);
  const [colors, setColors] = useState(null);
  const [site, setSite] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([fetchMenu(SLUG), fetchColors(SLUG), fetchInformation(SLUG)])
        .then(([menuData, colorData, siteData]) => {
          setMenu(menuData);
          setColors(colorData);
          setSite(siteData);
        })
        .catch((error) => setError(error.message));
  }, []);

  useEffect(() => {
    if (!colors) return;
    const root = document.documentElement.style;
    if (colors.color_primary) root.setProperty("--primary", colors.color_primary);
    if (colors.color_background) root.setProperty("--background", colors.color_background);
    if (colors.color_text) root.setProperty("--text", colors.color_text);
  }, [colors]);

  useEffect(() => {
    if (site) document.title = site.name;
  }, [site]);

  if (error) return <p>{error}</p>;
  if (!menu || !site) return <p>Loading…</p>;

  return <Menu menu={menu} />;
}