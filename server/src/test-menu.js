import { getMenuRows } from "./queries/menu.js";

const rows = await getMenuRows("pizzeria");
console.table(rows);
process.exit();