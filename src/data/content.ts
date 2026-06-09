export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "The whole house was done in a single day and you can actually feel the difference — it's quieter, and the afternoon glare is gone. The crew left the place cleaner than they found it.",
    name: "Brenda M.",
    detail: "Full-home replacement · La Jolla",
  },
  {
    quote:
      "We had an oddly shaped arched opening every other company said they 'couldn't really do.' ED templated it, fabricated it, and it looks like it was always there.",
    name: "Vincent A.",
    detail: "Custom arched windows · Hillcrest",
  },
  {
    quote:
      "Fair quote, no surprises, and they coordinated perfectly with our contractor. The multi-slide door is the best thing we did in the whole remodel.",
    name: "Alex L.",
    detail: "Patio door wall · North Park",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Every project starts with a free, no-pressure in-home consultation. We measure your openings, talk through glass and frame options, and give you a written, itemized quote — no obligation.",
  },
  {
    q: "How long does a typical installation take?",
    a: "Most whole-home replacements are completed in a single day. Custom, specialty, and commercial projects vary, and we'll give you a realistic timeline in your written estimate before any work begins.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Fully. We carry a current California contractor's license plus general liability and workers' compensation coverage. We're happy to share documentation before we start.",
  },
  {
    q: "What brands and glass packages do you install?",
    a: "We install premium vinyl, fiberglass, and aluminum-clad lines, and spec low-E, argon-filled, double and triple-pane glass to suit your home's orientation and your budget. We'll recommend the right package — not just the most expensive one.",
  },
  {
    q: "Is there a warranty?",
    a: "Two layers of protection: the manufacturer's product warranty on the windows themselves, plus our own lifetime workmanship warranty covering the installation and seal.",
  },
];
