import { describe, expect, it } from "vitest";
import { passwordSchema } from "../lib/password";

describe("Escolha da senha pelo aluno", () => {
  it.each(["123456", "abcdef", "ABCDEF", "a b c d", "!!!!!!"])(
    "aceita a escolha %s sem exigir combinação de caracteres",
    (password) => {
      expect(passwordSchema.parse(password)).toBe(password);
    },
  );
  it("preserva o mínimo necessário de seis caracteres", () => {
    expect(passwordSchema.safeParse("12345").success).toBe(false);
    expect(passwordSchema.safeParse("123456").success).toBe(true);
  });
});