import { z } from "zod";

// Match the existing account service minimum; do not add composition rules.
export const MIN_PASSWORD_LENGTH = 6;
export const passwordSchema = z.string().min(MIN_PASSWORD_LENGTH).max(72);