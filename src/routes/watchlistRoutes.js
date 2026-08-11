import express from "express"
import { addToWatchList, removeWatchlistItem } from "../controller/watchlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";
import { addToWatchListSchema } from "../validators/watchlistValidators.js";

const router = express.Router();

//we add auth middleware
router.use(authMiddleware)

router.post("/", validateRequest(addToWatchListSchema), addToWatchList)

router.delete("/:id", removeWatchlistItem)

export default router;
