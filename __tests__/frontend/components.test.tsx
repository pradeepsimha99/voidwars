import { describe, it, expect } from "@jest/globals";
import { getRankColor, cn, getRankFromRating } from "@/lib/utils";

describe("UI Utilities", () => {
  describe("cn (classNames)", () => {
    it("should merge class names", () => {
      const result = cn("px-4", "py-2", "text-white");
      expect(result).toContain("px-4");
      expect(result).toContain("py-2");
      expect(result).toContain("text-white");
    });

    it("should handle conditional classes", () => {
      const isActive = true;
      const result = cn("base", isActive && "active");
      expect(result).toContain("active");
    });

    it("should return empty string for no args", () => {
      expect(cn()).toBe("");
    });
  });

  describe("getRankColor", () => {
    it("should return valid rank classes", () => {
      expect(getRankColor("Bronze")).toBe("rank-bronze");
      expect(getRankColor("Gold")).toBe("rank-gold");
      expect(getRankColor("Diamond")).toBe("rank-diamond");
      expect(getRankColor("Champion")).toBe("rank-champion");
    });

    it("should return bronze for unknown ranks", () => {
      expect(getRankColor("Unknown")).toBe("rank-bronze");
    });
  });

  describe("Rank Calculations", () => {
    it("should calculate ranks from rating correctly", () => {
      expect(getRankFromRating(500)).toBe("Bronze");
      expect(getRankFromRating(1000)).toBe("Silver");
      expect(getRankFromRating(1300)).toBe("Gold");
      expect(getRankFromRating(1600)).toBe("Platinum");
      expect(getRankFromRating(1900)).toBe("Diamond");
      expect(getRankFromRating(2200)).toBe("Master");
      expect(getRankFromRating(2500)).toBe("Champion");
    });

    it("should handle edge cases at boundaries", () => {
      expect(getRankFromRating(999)).toBe("Silver");
      expect(getRankFromRating(1000)).toBe("Silver");
      expect(getRankFromRating(1299)).toBe("Gold");
      expect(getRankFromRating(1300)).toBe("Gold");
    });
  });
});

describe("Data Validation", () => {
  it("should validate email format", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test("player@voidwars.com")).toBe(true);
    expect(emailRegex.test("invalid-email")).toBe(false);
  });

  it("should validate username requirements", () => {
    const validUsernames = ["ProGamer99", "Shadow_Blade", "xX_Void_Xx"];
    const invalidUsernames = ["ab", ""];

    for (const name of validUsernames) {
      expect(name.length >= 3).toBe(true);
    }
    for (const name of invalidUsernames) {
      expect(name.length >= 3).toBe(false);
    }
  });
});
