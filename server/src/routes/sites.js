import { Router } from "express";
import { getMenuRows } from "../queries/menu.js";
import { getRestaurant } from "../queries/restaurants.js";
import { getRestaurantColors } from "../queries/themes.js";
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

router.get("/:slug/colors", async (req, res) => {
    try {
        const colors = await getRestaurantColors(req.params.slug);
        res.json(colors ?? {});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Could not get restaurant colors"});
    }
})

router.get("/:slug/info", async (req, res) => {
    try {
        const information = await getRestaurant(req.params.slug)
        res.json(information ?? null);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Could not get restaurant info"});
    }
})

export default router;