const products = [
  {
    sku: "SN-100",
    name: "NestPad Desk Mat",
    price: 29,
    colors: ["Charcoal", "Sage", "Navy"],
    summary: "Water-resistant desk mat with a non-slip base for keyboard, mouse, and writing setups.",
    badge: "Best seller",
    warranty: "1 year",
  },
  {
    sku: "SN-120",
    name: "LiftNest Laptop Stand",
    price: 48,
    colors: ["Silver", "Matte black"],
    summary: "Aluminum stand for 11 to 17 inch laptops up to 8.8 lb.",
    badge: "Ergonomic",
    warranty: "2 years",
  },
  {
    sku: "SN-140",
    name: "CableNest Kit",
    price: 18,
    colors: ["Black", "White"],
    summary: "Reusable ties, adhesive clips, sleeves, and labels for clean desk cable routing.",
    badge: "Budget pick",
    warranty: "90 days",
  },
  {
    sku: "SN-160",
    name: "GlowNest Webcam Light",
    price: 36,
    colors: ["Black"],
    summary: "USB-C webcam light with warm, neutral, and cool modes plus five brightness levels.",
    badge: "Video calls",
    warranty: "1 year",
  },
  {
    sku: "SN-180",
    name: "RestNest Wrist Support",
    price: 22,
    colors: ["Graphite", "Lavender", "Forest green"],
    summary: "Memory foam keyboard wrist support with a washable fabric cover.",
    badge: "Comfort",
    warranty: "1 year",
  },
  {
    sku: "SN-200",
    name: "FocusNest Starter Bundle",
    price: 99,
    colors: ["Charcoal", "Sage", "Navy"],
    summary: "Desk mat, laptop stand, and cable kit bundled for a complete study or work setup.",
    badge: "Bundle",
    warranty: "By item",
  },
];

const policies = {
  shipping: [
    "Economy shipping takes 5-8 business days and is free on orders over $50.",
    "Standard shipping takes 3-5 business days.",
    "Express shipping takes 1-2 business days.",
    "Orders normally process in 1-2 business days before shipping begins.",
    "SupportNest Demo Store ships only within the United States.",
  ],
  returns: [
    "Most items can be returned within 30 calendar days of delivery.",
    "Opened items are eligible if clean, complete, and not damaged by misuse.",
    "Change-of-mind returns have a $5.95 return label fee.",
    "Refunds are issued after warehouse inspection and may take 3-7 business days to post.",
  ],
  warranty: [
    "Warranty covers manufacturing defects under normal use.",
    "Accidental damage, misuse, and unauthorized repair are not covered.",
    "Support may request photos, video, troubleshooting details, and an order number.",
  ],
};

const faqs = [
  {
    question: "Do you ship internationally?",
    answer: "No. SupportNest Demo Store ships only within the United States.",
  },
  {
    question: "Can I return an opened item?",
    answer: "Yes, if it is within 30 days of delivery and the item is clean, complete, and not damaged by misuse.",
  },
  {
    question: "Does the webcam light include a wall adapter?",
    answer: "No. GlowNest Webcam Light includes a USB-C cable but does not include a wall power adapter.",
  },
  {
    question: "Does the laptop stand fit a 17-inch laptop?",
    answer: "Yes. LiftNest supports laptops from 11 to 17 inches up to 8.8 lb.",
  },
];

module.exports = { products, policies, faqs };
