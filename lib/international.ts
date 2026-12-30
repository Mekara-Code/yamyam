import type { Market } from "./market";
import { labels } from "./routes";

const en: Market = {
  home: {
    title: "Yam Yam tomato paste from Iran",
    intro: "From a spoonful in a breakfast omelette to a full case for a busy kitchen. Explore our 400 g and 800 g cans, compare pack sizes or ask about supply to your market.",
    sections: [
      ["From the pan to the plate", "Warm the paste gently in a little oil until the edges turn orange. Stir in a splash of water for a smooth base for pasta, soup or stew."],
      ["For distributors", "Both sizes come in cases of 12. Send the destination, quantity and preferred delivery window for a wholesale enquiry."],
    ],
  },
  products: {
    title: "Choose your can of tomato paste",
    intro: "Compare two sizes of Yam Yam tomato paste. Both have a Brix of 25 excluding salt and come in cases of twelve.",
    sections: [
      ["For occasional cooking", "Two 400 g cans give you the same net weight as one 800 g can. Open the second only when you need it."],
      ["For larger batches", "Choose the 800 g can with a plastic overcap for a large pot of stew or a batch of tomato sauce."],
    ],
  },
  product: {
    title: labels.en.product, intro: "Pasteurized Iranian tomato paste with a plastic overcap. Each case contains 12 cans for a total of 9.6 kg net.",
    sections: [
      ["Ingredients", "Strained, concentrated tomato juice and refined food-grade salt (up to 1.5%). Minimum 25 °Brix excluding salt."],
      ["Nutrition per 100 g", "74.35 kcal, 4.79 g protein, 13.18 g carbohydrates and 0.1 g fat, according to the label."],
      ["Storage", "Store unopened in a cool, dry place away from sunlight. Transfer the remainder to a clean covered glass container after opening and refrigerate. Check the lid for production date, expiry and batch code."],
    ],
  },
  small: {
    title: labels.en.small, intro: "For smaller meals and kitchens that use just a little paste at a time. Twelve 400 g cans give you 4.8 kg of tomato paste per case.",
    sections: [
      ["Portion by portion", "Use a spoonful to give a soup depth or to start an omelette. Keep the next can sealed until the current one is finished."],
      ["How to compare sizes", "The 400 g pack has the same Brix specification as the 800 g pack. Compare cost per kilogram by dividing your case price by 4.8."],
    ],
  },
  wholesale: {
    title: "Wholesale tomato paste enquiries", intro: "Request pricing for 12-can cases of Yam Yam tomato paste. Specify 400 g or 800 g, case count and delivery city.",
    sections: [
      ["Plan your order", "Ten cases contain 120 cans, or 48 kg for the smaller size and 96 kg for the larger. Net weight excludes packaging."],
      ["Compare quotes", "Ask for minimum quantities, freight, payment terms, lead time and quote validity. For mixed orders list each size on a separate line."],
    ],
  },
  export: {
    title: "Iranian tomato paste for importers", intro: "Check availability for your destination. Tell us the country, delivery point, pack size and estimated volume of your first shipment.",
    sections: [
      ["Product specification", "Yam Yam supplies 400 g and 800 g cans, packed 12 per case. Specify whether you need a batch analysis and which documents your importer requires."],
      ["Delivery and labelling", "Send any label language, pallet and delivery requirements. Confirm feasibility, terms and timing with the commercial team before placing an order."],
    ],
  },
  contact: {
    title: "Contact Yam Yam", intro: "Reach our commercial team about a product, a wholesale quote or a potential shipment from Iran.",
    sections: [
      ["Questions about a can", "Include the net weight, a photo of the label and the batch code printed on the lid so we can identify the product."],
      ["Trade enquiries", "Include your company, destination, quantities by size and a preferred contact method."],
    ],
  },
  about: {
    title: "About Yam Yam", intro: "Yam Yam is an Iranian tomato paste brand. Our two can sizes serve home cooks, professional kitchens and food retailers.",
    sections: [
      ["Where it comes from", "The 800 g can lists the production site at kilometre 55 of the Shiraz–Isfahan road in Iran. The red label carries the Yam Yam name in Persian."],
      ["Our kitchen", "Our recipes start with a small detail you can see, such as the moment the oil around the paste turns orange or the sauce starts clinging to pasta."],
    ],
  },
  blog: {
    title: "Cooking with tomato paste", intro: "Two simple dishes for two and a technique that gives both a rich, even colour.",
    sections: [
      ["Bloom the paste", "Spread a tablespoon of paste in a little warm oil over low heat. Stir until the oil turns orange-red, then loosen with warm water before the paste browns."],
      ["Persian breakfast omelette", "Warm one tablespoon of tomato paste as above. Add two tablespoons of water and stir until smooth. Add three beaten eggs and cook gently until set. Serve with warm flatbread."],
      ["Garlic and basil pasta", "Cook 200 g spaghetti. Soften a chopped garlic clove in olive oil, stir in two tablespoons of paste and add a little pasta water. Toss with the spaghetti and finish with fresh basil off the heat."],
    ],
  },
};
export default en;
