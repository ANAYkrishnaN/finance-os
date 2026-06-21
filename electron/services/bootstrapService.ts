import type { BootstrapPayload } from "../../shared/bootstrap.js";
import { bootstrapRepository } from "../db/repositories/bootstrapRepository.js";

export const getBootstrapPayload = (): BootstrapPayload => {
  return bootstrapRepository.getBootstrapPayload();
};
