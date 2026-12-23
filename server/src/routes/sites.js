import { Router } from "express";
import { getMenuRows } from "../queries/menu.js";
import { groupMenu } from "../utils/groupMenu.js";

const router = Router();

router.get("/:slug/menu", async (req, res) => {
    try {
        const rows = await getMenuRows(req.params.slug)
        res.json(groupMenu(rows));
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Could not get menu"});
    }
});

export default router;