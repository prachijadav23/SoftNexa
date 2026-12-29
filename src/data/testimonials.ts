export interface TestimonialItem {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  feedback: string;
  approved: boolean;
}

/**
 * Testimonials configuration.
 * Never invent fake testimonials. Add approved client entries here with `approved: true`.
 * When no approved testimonials are present, the UI displays an honest placeholder state.
 */
export const testimonials: TestimonialItem[] = [];

export const testimonialsConfig = {
  heading: "Built on Trust. Strengthened by Relationships.",
  placeholderTitle: "Client Feedback & Case Reviews",
  placeholderDescription:
    "We publish verified client testimonials only after formal project sign-off and client approval. Approved partner reviews will appear here.",
};
