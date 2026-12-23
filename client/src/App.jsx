import { useEffect, useState } from "react";
import { fetchMenu } from "./api.js";
import Menu from "./components/Menu.jsx";

export default function App() {
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenu("pizzeria")
        .then(setMenu)
        .catch(err => setError(err.message));
  }, []);

  if (error) return <p>{error}</p>;
  if (!menu) return <p>Loading…</p>;

  return <Menu menu={menu} />;
}