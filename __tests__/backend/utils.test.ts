import { describe, it, expect } from "@jest/globals";
import { formatNumber, formatTime, getRankFromRating, getLevelFromXp, generateId } from "@/lib/utils";

describe("Utility Functions", () => {
  describe("formatNumber", () => {
    it("should format numbers with K suffix", () => {
      expect(formatNumber(1500)).toBe("1.5K");
      expect(formatNumber(10000)).toBe("10.0K");
    });

    it("should format numbers with M suffix", () => {
      expect(formatNumber(1500000)).toBe("1.5M");
      expect(formatNumber(2000000)).toBe("2.0M");
    });

    it("should format small numbers without suffix", () => {
      expect(formatNumber(500)).toBe("500");
      expect(formatNumber(0)).toBe("0");
    });
  });

  describe("formatTime", () => {
    it("should format seconds into m:ss format", () => {
      expect(formatTime(60)).toBe("1:00");
      expect(formatTime(90)).toBe("1:30");
      expect(formatTime(0)).toBe("0:00");
    });
  });

  describe("getRankFromRating", () => {
    it("should return Champion for 2500+ rating", () => {
      expect(getRankFromRating(2500)).toBe("Champion");
      expect(getRankFromRating(3000)).toBe("Champion");
    });

    it("should return Bronze for low ratings", () => {
      expect(getRankFromRating(0)).toBe("Bronze");
      expect(getRankFromRating(500)).toBe("Bronze");
    });

    it("should return correct rank for each tier", () => {
      expect(getRankFromRating(1300)).toBe("Gold");
      expect(getRankFromRating(1600)).toBe("Platinum");
      expect(getRankFromRating(1900)).toBe("Diamond");
      expect(getRankFromRating(2200)).toBe("Master");
    });
  });

  describe("getLevelFromXp", () => {
    it("should start at level 1 with 0 XP", () => {
      const result = getLevelFromXp(0);
      expect(result.level).toBe(1);
      expect(result.currentXp).toBe(0);
    });
  });

  describe("generateId", () => {
    it("should generate unique IDs", () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });

    it("should return a string", () => {
      expect(typeof generateId()).toBe("string");
    });
  });
});
