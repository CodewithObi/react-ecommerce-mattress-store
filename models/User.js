/**
 * User Model - Represents a user account
 */
class User {
  constructor(data = {}) {
    this.id = data.id || null;
    this.email = data.email || '';
    this.firstName = data.firstName || '';
    this.lastName = data.lastName || '';
    this.phone = data.phone || '';
    this.address = data.address || null;
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
    this.financingApproved = data.financingApproved || false;
    this.financingLimit = data.financingLimit || 0;
  }

  /**
   * Get full name
   */
  getFullName() {
    return `${this.firstName} ${this.lastName}`.trim() || 'Guest';
  }

  /**
   * Get initials for avatar
   */
  getInitials() {
    const first = this.firstName ? this.firstName[0] : '';
    const last = this.lastName ? this.lastName[0] : '';
    return (first + last).toUpperCase() || 'G';
  }

  /**
   * Check if user has complete profile
   */
  hasCompleteProfile() {
    return !!(this.email && this.firstName && this.lastName);
  }

  /**
   * Check if user is eligible for financing
   */
  isFinancingEligible() {
    return this.financingApproved && this.financingLimit > 0;
  }

  /**
   * Get formatted financing limit
   */
  getFormattedFinancingLimit() {
    return `$${this.financingLimit.toLocaleString()}`;
  }

  /**
   * Update profile information
   */
  updateProfile(data) {
    if (data.firstName !== undefined) this.firstName = data.firstName;
    if (data.lastName !== undefined) this.lastName = data.lastName;
    if (data.email !== undefined) this.email = data.email;
    if (data.phone !== undefined) this.phone = data.phone;
    if (data.address !== undefined) this.address = data.address;
    return this;
  }

  /**
   * Convert to plain object
   */
  toJSON() {
    return {
      id: this.id,
      email: this.email,
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone,
      address: this.address,
      createdAt: this.createdAt.toISOString(),
      financingApproved: this.financingApproved,
      financingLimit: this.financingLimit
    };
  }

  /**
   * Create User from JSON data
   */
  static fromJSON(data) {
    return new User(data);
  }

  /**
   * Create a guest user
   */
  static createGuest() {
    return new User({
      id: 'guest',
      firstName: 'Guest',
      lastName: ''
    });
  }
}

export default User;
