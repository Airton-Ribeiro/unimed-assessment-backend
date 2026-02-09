export class VerificationCode {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly code: string,
    public readonly expiresAt: Date,
    public readonly createdAt: Date,
    public used: boolean = false,
  ) {}

  isExpired(): boolean {
    return new Date() > this.expiresAt;
  }

  isValid(): boolean {
    return !this.used && !this.isExpired();
  }

  markAsUsed(): void {
    this.used = true;
  }
}
