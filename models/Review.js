/**
 * Review Model - Represents a product review
 */
class Review {
  constructor(data = {}) {
    this.id = data.id || null;
    this.productId = data.productId || null;
    this.author = data.author || 'Anonymous';
    this.rating = data.rating || 5;
    this.title = data.title || '';
    this.content = data.content || '';
    this.date = data.date ? new Date(data.date) : new Date();
    this.verified = data.verified || false;
    this.helpful = data.helpful || 0;
    this.images = data.images || [];
  }

  /**
   * Get formatted date string
   */
  getFormattedDate() {
    return this.date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Get short formatted date
   */
  getShortDate() {
    return this.date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  /**
   * Check if review is positive (4+ stars)
   */
  isPositive() {
    return this.rating >= 4;
  }

  /**
   * Check if review is negative (2 or less stars)
   */
  isNegative() {
    return this.rating <= 2;
  }

  /**
   * Get star display array
   */
  getStarArray() {
    return Array(5).fill(false).map((_, i) => i < this.rating);
  }

  /**
   * Mark as helpful
   */
  markHelpful() {
    this.helpful += 1;
    return this;
  }

  /**
   * Convert to plain object
   */
  toJSON() {
    return {
      id: this.id,
      productId: this.productId,
      author: this.author,
      rating: this.rating,
      title: this.title,
      content: this.content,
      date: this.date.toISOString(),
      verified: this.verified,
      helpful: this.helpful,
      images: this.images
    };
  }

  /**
   * Create Review from JSON data
   */
  static fromJSON(data) {
    return new Review(data);
  }
}

export default Review;
