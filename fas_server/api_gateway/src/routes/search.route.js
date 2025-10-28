import express from "express";

import createServiceProxy from "../lib/proxyFactory.js";

const router = express.Router();
const SEARCH_SERVICE_URL = process.env.SEARCH_SERVICE_URL;

const commerceProxy = createServiceProxy(SEARCH_SERVICE_URL);

router.get("/", commerceProxy);

export default router;
