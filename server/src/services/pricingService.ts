interface PricingAttempt {
  timestamps: number[];
}

class PricingService {
  private attempts: Map<string, PricingAttempt> = new Map();
  private readonly SURGE_THRESHOLD = 3;
  private readonly SURGE_WINDOW = 5 * 60 * 1000; // 5 minutes
  private readonly RESET_WINDOW = 10 * 60 * 1000; // 10 minutes
  private readonly SURGE_PERCENTAGE = 0.10; // 10%

  constructor() {
    // Cleanup old attempts every minute
    setInterval(() => this.cleanup(), 60 * 1000);
  }

  private getKey(userId: string, flightId: string): string {
    return `${userId}:${flightId}`;
  }

  recordAttempt(userId: string, flightId: string): void {
    const key = this.getKey(userId, flightId);
    const now = Date.now();

    if (!this.attempts.has(key)) {
      this.attempts.set(key, { timestamps: [] });
    }

    const attempt = this.attempts.get(key)!;
    attempt.timestamps.push(now);
  }

  calculatePrice(userId: string, flightId: string, basePrice: number): number {
    const key = this.getKey(userId, flightId);
    const attempt = this.attempts.get(key);

    if (!attempt) {
      return basePrice;
    }

    const now = Date.now();
    
    // Filter timestamps within 5-minute window
    const recentAttempts = attempt.timestamps.filter(
      timestamp => now - timestamp <= this.SURGE_WINDOW
    );

    // Check if oldest attempt is within 10-minute window
    const oldestAttempt = Math.min(...attempt.timestamps);
    const shouldReset = now - oldestAttempt > this.RESET_WINDOW;

    if (shouldReset) {
      // Reset to base price after 10 minutes
      this.attempts.delete(key);
      return basePrice;
    }

    // Apply surge if 3+ attempts within 5 minutes
    if (recentAttempts.length >= this.SURGE_THRESHOLD) {
      return Math.round(basePrice * (1 + this.SURGE_PERCENTAGE));
    }

    return basePrice;
  }

  getSurgeInfo(userId: string, flightId: string): { isSurge: boolean; attemptsCount: number } {
    const key = this.getKey(userId, flightId);
    const attempt = this.attempts.get(key);

    if (!attempt) {
      return { isSurge: false, attemptsCount: 0 };
    }

    const now = Date.now();
    const recentAttempts = attempt.timestamps.filter(
      timestamp => now - timestamp <= this.SURGE_WINDOW
    );

    return {
      isSurge: recentAttempts.length >= this.SURGE_THRESHOLD,
      attemptsCount: recentAttempts.length,
    };
  }

  private cleanup(): void {
    const now = Date.now();
    
    for (const [key, attempt] of this.attempts.entries()) {
      const oldestAttempt = Math.min(...attempt.timestamps);
      
      if (now - oldestAttempt > this.RESET_WINDOW) {
        this.attempts.delete(key);
      }
    }
  }
}

export default new PricingService();
