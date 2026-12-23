import { getMenuRows } from "./queries/menu.js";
import { groupMenu } from "./utils/groupMenu.js";

const rows = await getMenuRows("pizzeria");
console.log(JSON.stringify(groupMenu(rows), null, 2));
process.exit();