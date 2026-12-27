/**
 * Friday X-thoughts carousels (1080×1350 slides with food-photo backgrounds).
 * Past ShortSync carousels used this cover+thoughts format; hosted on /social/{slug}
 * so Save All + QA match the recipe carousel workflow. No recipe macros/split.
 */
export const xThoughtCarousels = [
  {
    slug: "seven-dinner-rules-that-survive-a-real-week",
    // Old Nov 6 slug kept so existing links still resolve before/without the Vercel redirect.
    aliases: ["seven-thoughts-that-make-family-dinner-easier"],
    title: "Seven dinner rules that survive a real week",
    subtitle: "From stove splits to ugly bowls—what actually got dinner done.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-11-06",
    weekLabel: "Oct 26 – Nov 1, 2026",
    // Cover is card 1 / 8; cards 2–8 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-11-06/x-01.jpg", date: "Cover", label: "1 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-02.jpg", date: "Oct 26, 2026", label: "2 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-03.jpg", date: "Oct 27, 2026", label: "3 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-04.jpg", date: "Oct 28, 2026", label: "4 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-05.jpg", date: "Oct 29, 2026", label: "5 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-06.jpg", date: "Oct 30, 2026", label: "6 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-07.jpg", date: "Oct 31, 2026", label: "7 / 8" },
      { src: "/images/x-thoughts-2026-11-06/x-08.jpg", date: "Nov 1, 2026", label: "8 / 8" },
    ],
    caption: {
      default:
        "Seven dinner rules that survive a real week—stove splits, lunch slots, ugly bowls and all. Save this for the next 5:30 scramble. Full notes: link in bio.\n\n#WeeknightDinner #FamilyMeals #RealLifeFood",
      tiktok:
        "Seven dinner rules that survive a real week—stove splits, lunch slots, ugly bowls and all. Save this for the next 5:30 scramble. Full notes: link in bio.\n\n#WeeknightDinner #FamilyMeals #RealLifeFood",
    },
  },
  {
    slug: "seven-small-dinner-moves-that-get-made",
    title: "Seven small dinner moves that get made",
    subtitle: "A fresh side, a second finish, crunch worth protecting—what got dinner done Nov 2–8.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-11-13",
    weekLabel: "Nov 2 – Nov 8, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-11-13/x-01.jpg", date: "Nov 2, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-02.jpg", date: "Nov 3, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-03.jpg", date: "Nov 4, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-04.jpg", date: "Nov 5, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-05.jpg", date: "Nov 6, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-06.jpg", date: "Nov 7, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-11-13/x-07.jpg", date: "Nov 8, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven small dinner moves from this week: a fresh side for freezer nights, a second finish instead of a second dinner, and crunch worth protecting. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #WeeknightDinner #CookingTips",
      tiktok:
        "Seven small dinner moves from this week: a fresh side for freezer nights, a second finish instead of a second dinner, and crunch worth protecting. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #WeeknightDinner #CookingTips",
    },
  },
  {
    slug: "seven-small-fixes-before-you-change-the-meal",
    title: "Seven small fixes before you change the meal",
    subtitle: "Check the labels, cut the extra mix-in, serve it unassembled—what got food made Nov 9–15.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-11-20",
    weekLabel: "Nov 9 – Nov 15, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-11-20/x-01.jpg", date: "Nov 9, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-02.jpg", date: "Nov 10, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-03.jpg", date: "Nov 11, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-04.jpg", date: "Nov 12, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-05.jpg", date: "Nov 13, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-06.jpg", date: "Nov 14, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-11-20/x-07.jpg", date: "Nov 15, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven small fixes from this week: check viral macros against your own labels, beat the delivery app with a 15-minute fallback, and serve picky eaters the same food, unassembled. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #HighProtein #PickyEaters",
      tiktok:
        "Seven small fixes from this week: check viral macros against your own labels, beat the delivery app with a 15-minute fallback, and serve picky eaters the same food, unassembled. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #HighProtein #PickyEaters",
    },
  },
  {
    slug: "seven-ways-to-keep-the-table-simple",
    title: "Seven ways to keep the table simple",
    subtitle: "Split the carb, plan the dessert, fit Thanksgiving to your table—what got food made Nov 16–22.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-11-27",
    weekLabel: "Nov 16 – Nov 22, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    // Card 5 is the Nov 20 thought (posted Nov 21; posts can't be backdated).
    cards: [
      { src: "/images/x-thoughts-2026-11-27/x-01.jpg", date: "Nov 16, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-02.jpg", date: "Nov 17, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-03.jpg", date: "Nov 18, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-04.jpg", date: "Nov 19, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-05.jpg", date: "Nov 20, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-06.jpg", date: "Nov 21, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-11-27/x-07.jpg", date: "Nov 22, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven simple moves from this week: split the carb instead of the meal, plan dessert into the day, and fit Thanksgiving to the table you actually have. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #Thanksgiving #HighProtein",
      tiktok:
        "Seven simple moves from this week: split the carb instead of the meal, plan dessert into the day, and fit Thanksgiving to the table you actually have. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #Thanksgiving #HighProtein",
    },
  },
  {
    slug: "seven-ways-to-keep-one-family-table",
    title: "Seven ways to keep one family table",
    subtitle: "A backup dinner, one mac batch for three nights, the same plate in smaller portions—what got food made Nov 23–29.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-12-04",
    weekLabel: "Nov 23 – Nov 29, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-12-04/x-01.jpg", date: "Nov 23, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-02.jpg", date: "Nov 24, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-03.jpg", date: "Nov 25, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-04.jpg", date: "Nov 26, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-05.jpg", date: "Nov 27, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-06.jpg", date: "Nov 28, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-12-04/x-07.jpg", date: "Nov 29, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven family-table moves from Thanksgiving week: a backup dinner for when the plan falls apart, one mac batch that covers three nights, and the same food on every plate, just portioned differently. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MealPrep #Thanksgiving",
      tiktok:
        "Seven family-table moves from Thanksgiving week: a backup dinner for when the plan falls apart, one mac batch that covers three nights, and the same food on every plate, just portioned differently. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MealPrep #Thanksgiving",
    },
  },
  {
    slug: "seven-ways-to-cut-at-the-family-table",
    title: "Seven ways to cut at the family table",
    subtitle: "Plan the favorites in, watch the weekly trend, split the sauce not the meal—what got food made Nov 29–Dec 6.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-12-11",
    weekLabel: "Nov 29 – Dec 6, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    // No Dec 5 post; card 7 is the Dec 6 thought.
    cards: [
      { src: "/images/x-thoughts-2026-12-11/x-01.jpg", date: "Nov 29, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-02.jpg", date: "Nov 30, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-03.jpg", date: "Dec 1, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-04.jpg", date: "Dec 2, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-05.jpg", date: "Dec 3, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-06.jpg", date: "Dec 4, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-12-11/x-07.jpg", date: "Dec 6, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven cut-week moves: plan your favorites in, watch the weekly trend instead of one morning, and split the sauce instead of the meal. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #HighProtein",
      tiktok:
        "Seven cut-week moves: plan your favorites in, watch the weekly trend instead of one morning, and split the sauce instead of the meal. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #HighProtein",
    },
  },
  {
    slug: "seven-plans-with-an-exit",
    title: "Seven plans with an exit",
    subtitle: "A cheaper Creami base, one batch two sauces, a planned treat and a steak night with one pan—what got food made Dec 4–13.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-12-18",
    weekLabel: "Dec 4 – Dec 13, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-12-18/x-01.jpg", date: "Dec 4, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-02.jpg", date: "Dec 6, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-03.jpg", date: "Dec 7, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-04.jpg", date: "Dec 8, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-05.jpg", date: "Dec 9, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-06.jpg", date: "Dec 12, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-12-18/x-07.jpg", date: "Dec 13, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven small plan-ahead moves from this week: a homemade Creami base for under $4, one chili chicken batch that splits before the sauce, and a plan with an exit so one off-script night doesn't derail the rest. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #MealPrep",
      tiktok:
        "Seven small plan-ahead moves from this week: a homemade Creami base for under $4, one chili chicken batch that splits before the sauce, and a plan with an exit so one off-script night doesn't derail the rest. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #MealPrep",
    },
  },
  {
    slug: "seven-ways-to-keep-the-week-enjoyable",
    title: "Seven ways to keep the week enjoyable",
    subtitle: "Kids in the kitchen outside the dinner rush, upgraded boxed mac, brighter leftover rice and a logged social meal—what got food made Dec 14–20.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2026-12-25",
    weekLabel: "Dec 14 – Dec 20, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2026-12-25/x-01.jpg", date: "Dec 14, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-02.jpg", date: "Dec 15, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-03.jpg", date: "Dec 16, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-04.jpg", date: "Dec 17, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-05.jpg", date: "Dec 18, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-06.jpg", date: "Dec 19, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2026-12-25/x-07.jpg", date: "Dec 20, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven flexible-eating notes from this week: kids in the kitchen outside the dinner rush, judging the weekly trend instead of one weigh-in, an upgraded boxed mac, and a social meal that doesn't write off the whole day. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #HighProtein",
      tiktok:
        "Seven flexible-eating notes from this week: kids in the kitchen outside the dinner rush, judging the weekly trend instead of one weigh-in, an upgraded boxed mac, and a social meal that doesn't write off the whole day. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #MacroTracking #HighProtein",
    },
  },
  {
    slug: "seven-notes-for-a-normal-week",
    title: "Seven notes for a normal week",
    subtitle: "A blind cocoa taste test, photo-logged egg muffins, chicken parm donuts and a no-punishment reset—what got food made Dec 21–27.",
    // Friday publish date for this carousel (not the first daily thought date).
    initialMainPostDate: "2027-01-01",
    weekLabel: "Dec 21 – Dec 27, 2026",
    // First card is the thumbnail (no separate cover); cards 1–7 are the seven daily thoughts.
    cards: [
      { src: "/images/x-thoughts-2027-01-01/x-01.jpg", date: "Dec 21, 2026", label: "1 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-02.jpg", date: "Dec 22, 2026", label: "2 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-03.jpg", date: "Dec 23, 2026", label: "3 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-04.jpg", date: "Dec 24, 2026", label: "4 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-05.jpg", date: "Dec 25, 2026", label: "5 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-06.jpg", date: "Dec 26, 2026", label: "6 / 7" },
      { src: "/images/x-thoughts-2027-01-01/x-07.jpg", date: "Dec 27, 2026", label: "7 / 7" },
    ],
    caption: {
      default:
        "Seven notes from the week after Christmas: a lighter cocoa my daughter picked in a blind taste test, photo-logging homemade egg muffins, chicken parm baked into donuts, and a reset that's just your next normal meal. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #Nutrition #MealPlanning",
      tiktok:
        "Seven notes from the week after Christmas: a lighter cocoa my daughter picked in a blind taste test, photo-logging homemade egg muffins, chicken parm baked into donuts, and a reset that's just your next normal meal. Save this for the next 5:30 scramble. Full recipes: link in bio.\n\n#FamilyDinner #Nutrition #MealPlanning",
    },
  },
];

export function findXThoughtCarousel(slug) {
  return (
    xThoughtCarousels.find(
      (c) => c.slug === slug || (c.aliases || []).includes(slug),
    ) || null
  );
}
