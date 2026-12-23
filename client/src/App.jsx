import { useState, useEffect } from "react";
import { fetchMenu } from "./api.js";

export default function App() {
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenu("pizzeria")
        .then(setMenu)
        .catch(err => setError(err.message));
  }, [])

  if (error) return <p>{error.message}</p>;
  if (!menu) return <p>Loading...</p>;

  return <pre>{JSON.stringify(menu, null, 2)}</pre>
}