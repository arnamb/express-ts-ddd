import { Router } from "express";
import health from './health.routes';

const api = Router();

api.use(health)

export default api;