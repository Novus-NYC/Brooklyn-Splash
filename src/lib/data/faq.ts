export type FaqItem = {
  question: string
  answer: string
}

export const servicesFaq: FaqItem[] = [
  {
    question: "What does the “+” after a price mean?",
    answer:
      "It’s the starting price. Very dirty interiors, pet hair or bigger vehicles can cost more, and we tell you the price before we start.",
  },
  {
    question: "Do you use brushes or a tunnel?",
    answer: "No. Every car is foamed, washed with mitts and dried by hand. Nothing spins against your paint.",
  },
  {
    // TODO: confirm the walk-in policy with the owner.
    question: "Do I need an appointment?",
    answer: "You can pull up to the lot during opening hours, or book ahead so we’re ready for you.",
  },
  {
    question: "What is steam detailing?",
    answer:
      "High-heat vapor lifts grime from seats, carpets, vents and leather, using far less water than a regular wash. It’s part of the Ultimate Splash.",
  },
  {
    question: "Can the van come to my business?",
    answer:
      "Yes. The mobile van pressure washes fleets, buses, heavy machinery, fences, concrete and property. Send a request and we’ll quote the job.",
  },
]
