import { CuisineDish } from '../types';

type DishSeed = {
  name: string;
  subtitle: string;
  story: string;
  funFacts: string[];
  images: string[];
  prepTimeMin: number;
  cookTimeMin: number;
  servings: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  ingredients: { name: string; amount: string; notes?: string }[];
  steps: { title: string; description: string; duration?: number; tip?: string }[];
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const seedToDish = (cuisineCode: string, seed: DishSeed): CuisineDish => ({
  id: `${cuisineCode.toLowerCase()}-${slugify(seed.name)}`,
  cuisineCode,
  name: seed.name,
  subtitle: seed.subtitle,
  images: seed.images,
  story: seed.story,
  funFacts: seed.funFacts,
  prepTimeMin: seed.prepTimeMin,
  cookTimeMin: seed.cookTimeMin,
  servings: seed.servings,
  skillLevel: seed.skillLevel,
  ingredients: seed.ingredients,
  steps: seed.steps.map((step, index) => ({
    order: index + 1,
    title: step.title,
    description: step.description,
    duration: step.duration,
    tip: step.tip,
  })),
});

const CUISINE_SEEDS: Record<string, DishSeed[]> = {
  JP: [
    {
      name: 'Ramen',
      subtitle: 'Rich noodle soup with layered broth',
      story:
        'Ramen evolved from Chinese wheat noodles and became a Japanese comfort icon after World War II. Each region, from Sapporo to Hakata, built its own signature broth and noodle style.',
      funFacts: [
        'Japan has ramen museums where you can build your own bowl.',
        'Slurping is considered polite because it shows you are enjoying it.',
        'Some ramen shops have vending machines for ordering before you sit.',
      ],
      images: [
        'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 25,
      cookTimeMin: 45,
      servings: 4,
      skillLevel: 'intermediate',
      ingredients: [
        { name: 'Fresh ramen noodles', amount: '400 g' },
        { name: 'Chicken stock', amount: '1.5 L' },
        { name: 'Soy sauce', amount: '4 tbsp' },
        { name: 'Miso paste', amount: '2 tbsp' },
        { name: 'Soft-boiled eggs', amount: '4' },
        { name: 'Sliced scallions', amount: '1/2 cup' },
      ],
      steps: [
        {
          title: 'Build the broth',
          description: 'Simmer stock with soy sauce and miso until deep and savory.',
          duration: 20,
          tip: 'Do not boil aggressively; gentle heat keeps broth clear.',
        },
        {
          title: 'Prepare toppings',
          description: 'Slice proteins, blanch greens, and halve eggs for plating.',
          duration: 10,
        },
        {
          title: 'Cook noodles',
          description: 'Boil noodles until just springy, then drain quickly.',
          duration: 4,
        },
        {
          title: 'Assemble bowls',
          description: 'Ladle broth over noodles and arrange toppings in sections.',
          duration: 5,
        },
      ],
    },
    {
      name: 'Sushi',
      subtitle: 'Vinegared rice with fish and seasonal toppings',
      story:
        'What began as a preservation method in Southeast Asia transformed in Edo-era Japan into quick, elegant nigiri served from street stalls. It is now one of Japans most recognized culinary arts.',
      funFacts: [
        'The green paste with most sushi is often dyed horseradish, not real wasabi.',
        'Nigiri was once sold as fast food in busy Tokyo districts.',
        'Sushi chefs train for years to perfect rice temperature and texture.',
      ],
      images: [
        'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 35,
      cookTimeMin: 20,
      servings: 4,
      skillLevel: 'advanced',
      ingredients: [
        { name: 'Sushi rice', amount: '2 cups' },
        { name: 'Rice vinegar', amount: '4 tbsp' },
        { name: 'Sugar', amount: '1 tbsp' },
        { name: 'Nori sheets', amount: '8' },
        { name: 'Sashimi-grade salmon', amount: '250 g' },
        { name: 'Cucumber strips', amount: '1 cup' },
      ],
      steps: [
        {
          title: 'Season rice',
          description: 'Cook rice and fold in vinegar, sugar, and salt while warm.',
          duration: 15,
        },
        {
          title: 'Set mise en place',
          description: 'Slice fillings into thin, even lengths for easier rolling.',
          duration: 10,
        },
        {
          title: 'Roll or shape',
          description: 'Spread rice on nori and roll tightly, or shape nigiri by hand.',
          duration: 15,
        },
        {
          title: 'Slice and serve',
          description: 'Use a wet sharp knife and serve immediately with soy and ginger.',
          duration: 5,
        },
      ],
    },
    {
      name: 'Katsu Curry',
      subtitle: 'Crispy cutlet with mild Japanese curry',
      story:
        'Katsu curry combines Western-style breaded cutlets with Japanese curry, a dish introduced through naval and British influences in the late 19th century.',
      funFacts: [
        'Japanese curry blocks are sold like chocolate bars in supermarkets.',
        'Tonkatsu and curry are sometimes served separately for extra crunch.',
        'Some restaurants offer giant challenge portions called mountain curry.',
      ],
      images: [
        'https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 20,
      cookTimeMin: 35,
      servings: 4,
      skillLevel: 'intermediate',
      ingredients: [
        { name: 'Pork cutlets', amount: '4 pieces' },
        { name: 'Panko breadcrumbs', amount: '1.5 cups' },
        { name: 'Eggs', amount: '2' },
        { name: 'Flour', amount: '1/2 cup' },
        { name: 'Japanese curry roux', amount: '100 g' },
        { name: 'Steamed rice', amount: '4 cups' },
      ],
      steps: [
        {
          title: 'Make curry sauce',
          description: 'Simmer onions and carrots, then melt in curry roux.',
          duration: 20,
        },
        {
          title: 'Bread cutlets',
          description: 'Coat pork in flour, egg, and panko for a crisp shell.',
          duration: 8,
        },
        {
          title: 'Fry until golden',
          description: 'Deep fry cutlets until cooked through and crunchy.',
          duration: 7,
        },
        {
          title: 'Plate',
          description: 'Slice cutlets, spoon over curry, and serve with rice.',
          duration: 3,
        },
      ],
    },
    {
      name: 'Okonomiyaki',
      subtitle: 'Savory cabbage pancake loaded with toppings',
      story:
        'Okonomiyaki means grilled as you like it and gained popularity in Osaka and Hiroshima as a hearty post-war meal made from affordable ingredients.',
      funFacts: [
        'Some places let you cook it yourself on a hot plate at the table.',
        'The zig-zag mayo topping is almost a national art form.',
        'Hiroshima style stacks ingredients in layers rather than mixing.',
      ],
      images: [
        'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1553621042-2f1c328f6a6a?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 15,
      cookTimeMin: 18,
      servings: 3,
      skillLevel: 'beginner',
      ingredients: [
        { name: 'Cabbage, shredded', amount: '4 cups' },
        { name: 'All-purpose flour', amount: '1 cup' },
        { name: 'Dashi stock', amount: '3/4 cup' },
        { name: 'Eggs', amount: '2' },
        { name: 'Okonomiyaki sauce', amount: '4 tbsp' },
        { name: 'Japanese mayo', amount: '3 tbsp' },
      ],
      steps: [
        {
          title: 'Mix batter',
          description: 'Whisk flour, dashi, and eggs, then fold in cabbage.',
          duration: 5,
        },
        {
          title: 'Pan cook',
          description: 'Pour batter into skillet and cook both sides until set.',
          duration: 10,
        },
        {
          title: 'Brush sauces',
          description: 'Spread savory sauce and pipe mayo in thin lines.',
          duration: 2,
        },
        {
          title: 'Finish',
          description: 'Top with bonito flakes or seaweed and serve hot.',
          duration: 1,
        },
      ],
    },
    {
      name: 'Mochi',
      subtitle: 'Chewy rice cakes with sweet fillings',
      story:
        'Mochi is deeply tied to Japanese celebrations, especially New Year rituals, where pounding glutinous rice symbolizes renewal and luck.',
      funFacts: [
        'Traditional mochi pounding is a two-person rhythm performance.',
        'Daifuku mochi often hides sweet bean paste in the center.',
        'Frozen mochi ice cream became globally popular in the 1990s.',
      ],
      images: [
        'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582450871972-ab5ca4d6f6f5?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 20,
      cookTimeMin: 10,
      servings: 8,
      skillLevel: 'intermediate',
      ingredients: [
        { name: 'Glutinous rice flour', amount: '1 cup' },
        { name: 'Sugar', amount: '1/4 cup' },
        { name: 'Water', amount: '3/4 cup' },
        { name: 'Cornstarch', amount: '1/3 cup', notes: 'for dusting' },
        { name: 'Sweet red bean paste', amount: '8 tbsp' },
      ],
      steps: [
        {
          title: 'Cook dough',
          description: 'Microwave or steam rice flour mixture until glossy and elastic.',
          duration: 8,
        },
        {
          title: 'Cool and dust',
          description: 'Turn dough onto starch-dusted surface to prevent sticking.',
          duration: 4,
        },
        {
          title: 'Fill',
          description: 'Portion dough and wrap around red bean paste balls.',
          duration: 8,
        },
        {
          title: 'Chill briefly',
          description: 'Rest mochi so texture sets before serving.',
          duration: 10,
        },
      ],
    },
  ],
  MX: [
    {
      name: 'Tacos al Pastor',
      subtitle: 'Marinated pork tacos with pineapple',
      story:
        'Tacos al pastor were inspired by Lebanese shawarma techniques brought to Mexico in the 20th century, then adapted with local chilies and achiote.',
      funFacts: [
        'Many taquerias shave the meat directly from a spinning trompo.',
        'A pineapple slice on top is both garnish and juice booster.',
        'Street debates over best salsa are very serious business.',
      ],
      images: [
        'https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 30,
      cookTimeMin: 25,
      servings: 5,
      skillLevel: 'intermediate',
      ingredients: [
        { name: 'Pork shoulder, sliced', amount: '800 g' },
        { name: 'Achiote paste', amount: '3 tbsp' },
        { name: 'Pineapple juice', amount: '1/2 cup' },
        { name: 'Corn tortillas', amount: '15' },
        { name: 'Onion, diced', amount: '1 cup' },
        { name: 'Cilantro', amount: '1/2 cup' },
      ],
      steps: [
        {
          title: 'Marinate pork',
          description: 'Blend achiote with pineapple juice and coat pork thoroughly.',
          duration: 15,
        },
        {
          title: 'Cook meat',
          description: 'Grill or pan sear on high heat until caramelized.',
          duration: 12,
        },
        {
          title: 'Warm tortillas',
          description: 'Heat tortillas on dry skillet until flexible and fragrant.',
          duration: 4,
        },
        {
          title: 'Assemble tacos',
          description: 'Top with pork, onion, cilantro, and pineapple bits.',
          duration: 4,
        },
      ],
    },
    {
      name: 'Mole Poblano',
      subtitle: 'Complex chili and chocolate sauce',
      story:
        'A celebrated sauce from Puebla, mole poblano mixes indigenous chilies with Old World spices. It became iconic in convent and festival cooking traditions.',
      funFacts: [
        'Authentic mole can include 20 or more ingredients.',
        'Many families keep secret mole ratios for generations.',
        'It tastes better the next day after flavors settle.',
      ],
      images: [
        'https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 35,
      cookTimeMin: 50,
      servings: 6,
      skillLevel: 'advanced',
      ingredients: [
        { name: 'Dried ancho chilies', amount: '4' },
        { name: 'Dried pasilla chilies', amount: '3' },
        { name: 'Tomato', amount: '2 medium' },
        { name: 'Dark chocolate', amount: '40 g' },
        { name: 'Chicken stock', amount: '3 cups' },
        { name: 'Cooked chicken pieces', amount: '1 kg' },
      ],
      steps: [
        {
          title: 'Toast and soak chilies',
          description: 'Briefly toast chilies, then soak until softened.',
          duration: 12,
        },
        {
          title: 'Blend base',
          description: 'Blend chilies with tomato, spices, and stock to a smooth sauce.',
          duration: 15,
        },
        {
          title: 'Simmer mole',
          description: 'Cook sauce gently and stir in chocolate until glossy.',
          duration: 20,
        },
        {
          title: 'Finish with chicken',
          description: 'Warm chicken in mole and serve with rice or tortillas.',
          duration: 10,
        },
      ],
    },
    {
      name: 'Chiles en Nogada',
      subtitle: 'Stuffed poblano with walnut cream',
      story:
        'This patriotic dish from Puebla reflects Mexicos flag colors: green poblano, white walnut sauce, and red pomegranate seeds.',
      funFacts: [
        'It is traditionally eaten around Mexican Independence celebrations.',
        'The filling balances sweet fruit with savory meat.',
        'Walnut sauce is often chilled before serving.',
      ],
      images: [
        'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1619740455993-9e612b1af4ad?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 30,
      cookTimeMin: 40,
      servings: 4,
      skillLevel: 'advanced',
      ingredients: [
        { name: 'Poblano peppers', amount: '4 large' },
        { name: 'Ground beef or pork', amount: '500 g' },
        { name: 'Apple, diced', amount: '1' },
        { name: 'Walnuts', amount: '1 cup' },
        { name: 'Milk', amount: '3/4 cup' },
        { name: 'Pomegranate seeds', amount: '1/2 cup' },
      ],
      steps: [
        {
          title: 'Roast peppers',
          description: 'Char poblanos and peel skin for soft texture.',
          duration: 12,
        },
        {
          title: 'Cook filling',
          description: 'Saute meat with fruit and aromatics until fragrant.',
          duration: 15,
        },
        {
          title: 'Blend nogada',
          description: 'Blend walnuts with milk and a pinch of sugar.',
          duration: 8,
        },
        {
          title: 'Assemble',
          description: 'Stuff peppers, coat with walnut sauce, and top with pomegranate.',
          duration: 5,
        },
      ],
    },
    {
      name: 'Pozole Rojo',
      subtitle: 'Hominy stew with chili broth',
      story:
        'Pozole has pre-Hispanic roots and remains a major celebration dish across Mexico, especially for family gatherings and national holidays.',
      funFacts: [
        'Hominy kernels are nixtamalized corn and puff dramatically while cooking.',
        'Toppings are customizable, from cabbage to radish and lime.',
        'Many regions have white, green, and red pozole versions.',
      ],
      images: [
        'https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1599785209707-28d2b145a5ea?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 20,
      cookTimeMin: 90,
      servings: 6,
      skillLevel: 'intermediate',
      ingredients: [
        { name: 'Pork shoulder', amount: '900 g' },
        { name: 'Hominy, canned', amount: '2 cans' },
        { name: 'Guajillo chilies', amount: '5' },
        { name: 'Garlic cloves', amount: '4' },
        { name: 'Onion', amount: '1' },
        { name: 'Cabbage, shredded', amount: '2 cups', notes: 'for topping' },
      ],
      steps: [
        {
          title: 'Simmer pork',
          description: 'Cook pork with onion and garlic until tender.',
          duration: 60,
        },
        {
          title: 'Blend chili base',
          description: 'Soak chilies, blend smooth, and strain into pot.',
          duration: 15,
        },
        {
          title: 'Add hominy',
          description: 'Simmer with broth until flavors combine.',
          duration: 20,
        },
        {
          title: 'Serve with toppings',
          description: 'Set out lime, cabbage, radish, and oregano.',
          duration: 5,
        },
      ],
    },
    {
      name: 'Flan',
      subtitle: 'Silky caramel custard',
      story:
        'Flan arrived through Spanish culinary traditions and became a beloved dessert throughout Mexico, often served at birthdays and Sunday meals.',
      funFacts: [
        'A perfect flan jiggles gently in the center when baked.',
        'Steam baking prevents cracks and keeps texture smooth.',
        'Turning it out is the most dramatic dessert reveal in many kitchens.',
      ],
      images: [
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1625944525533-473f1f45d34d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80',
      ],
      prepTimeMin: 15,
      cookTimeMin: 50,
      servings: 8,
      skillLevel: 'beginner',
      ingredients: [
        { name: 'Sugar', amount: '1 cup', notes: 'divided' },
        { name: 'Eggs', amount: '5' },
        { name: 'Sweetened condensed milk', amount: '1 can' },
        { name: 'Evaporated milk', amount: '1 can' },
        { name: 'Vanilla extract', amount: '1 tsp' },
      ],
      steps: [
        {
          title: 'Make caramel',
          description: 'Cook sugar until amber and pour into baking mold.',
          duration: 6,
        },
        {
          title: 'Blend custard',
          description: 'Whisk eggs, milks, and vanilla without adding too much air.',
          duration: 5,
        },
        {
          title: 'Bake in water bath',
          description: 'Bake until edges set and center is just wobbly.',
          duration: 45,
        },
        {
          title: 'Chill and unmold',
          description: 'Refrigerate fully before inverting onto serving plate.',
          duration: 10,
        },
      ],
    },
  ],
};

const FALLBACK_SEEDS: DishSeed[] = [
  {
    name: 'Signature Street Plate',
    subtitle: 'Popular local favorite from this cuisine',
    story:
      'This dish grew from home kitchens into markets and festival stalls, becoming a must-try symbol of local flavor and hospitality.',
    funFacts: [
      'Locals often have friendly debates about the best neighborhood version.',
      'The dish is commonly served at celebrations and family gatherings.',
      'Regional toppings can completely change its final character.',
    ],
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80',
    ],
    prepTimeMin: 20,
    cookTimeMin: 30,
    servings: 4,
    skillLevel: 'beginner',
    ingredients: [
      { name: 'Protein of choice', amount: '500 g' },
      { name: 'Aromatics', amount: '1 cup' },
      { name: 'Regional spice blend', amount: '2 tbsp' },
      { name: 'Vegetables', amount: '2 cups' },
      { name: 'Staple grain or bread', amount: '4 servings' },
    ],
    steps: [
      {
        title: 'Season and prep',
        description: 'Coat ingredients with spice blend and aromatics.',
        duration: 10,
      },
      {
        title: 'Cook main components',
        description: 'Cook protein and vegetables until deeply flavorful.',
        duration: 20,
      },
      {
        title: 'Finish sauce',
        description: 'Adjust seasoning with acid, salt, and fresh herbs.',
        duration: 5,
      },
      {
        title: 'Serve hot',
        description: 'Plate with staple grain or bread and garnish generously.',
        duration: 3,
      },
    ],
  },
  {
    name: 'Home-Style Stew',
    subtitle: 'Comforting one-pot family recipe',
    story:
      'This slow-cooked stew style appears in many homes as practical comfort food, often adapted with seasonal produce and what is available in the pantry.',
    funFacts: [
      'Stews often taste even better the next day.',
      'Every family adds one personal ingredient they swear by.',
      'Served with bread or rice, it is a complete meal in one bowl.',
    ],
    images: [
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=80',
    ],
    prepTimeMin: 15,
    cookTimeMin: 50,
    servings: 5,
    skillLevel: 'beginner',
    ingredients: [
      { name: 'Stew meat or legumes', amount: '600 g' },
      { name: 'Onion and garlic', amount: '1 cup' },
      { name: 'Tomato or stock base', amount: '3 cups' },
      { name: 'Root vegetables', amount: '2 cups' },
      { name: 'Herbs', amount: '2 tbsp' },
    ],
    steps: [
      {
        title: 'Brown base',
        description: 'Saute aromatics and brown protein for depth.',
        duration: 12,
      },
      {
        title: 'Build liquid',
        description: 'Add stock and vegetables, then bring to a simmer.',
        duration: 8,
      },
      {
        title: 'Slow cook',
        description: 'Cover and cook gently until tender.',
        duration: 35,
      },
      {
        title: 'Balance flavor',
        description: 'Taste, adjust seasoning, and finish with herbs.',
        duration: 4,
      },
    ],
  },
  {
    name: 'Festival Rice',
    subtitle: 'Fragrant rice dish for celebrations',
    story:
      'Festive rice dishes are central to gatherings, often layered with spices and proteins to serve many guests from one big pot.',
    funFacts: [
      'Large family events often assign one person as the rice specialist.',
      'Colorful garnishes are used to make the dish look ceremonial.',
      'Rice leftovers are commonly transformed into next-day breakfast.',
    ],
    images: [
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80',
    ],
    prepTimeMin: 20,
    cookTimeMin: 35,
    servings: 6,
    skillLevel: 'intermediate',
    ingredients: [
      { name: 'Long-grain rice', amount: '2 cups' },
      { name: 'Stock', amount: '3.5 cups' },
      { name: 'Spice blend', amount: '1.5 tbsp' },
      { name: 'Mixed vegetables', amount: '1.5 cups' },
      { name: 'Protein cubes', amount: '400 g', notes: 'optional' },
    ],
    steps: [
      {
        title: 'Toast rice',
        description: 'Lightly toast rice with spices in oil or butter.',
        duration: 6,
      },
      {
        title: 'Add stock',
        description: 'Pour stock and bring to a steady boil.',
        duration: 4,
      },
      {
        title: 'Steam',
        description: 'Cover and cook on low heat until fluffy.',
        duration: 20,
      },
      {
        title: 'Fold and rest',
        description: 'Fluff rice with fork and rest before serving.',
        duration: 5,
      },
    ],
  },
  {
    name: 'Coastal Grill',
    subtitle: 'Char-grilled seafood with bright herbs',
    story:
      'Coastal communities shaped this style around fresh catch, quick grilling, and citrus-based marinades that preserve and brighten seafood flavors.',
    funFacts: [
      'Fresh fish markets often sell pre-mixed spice rub unique to the port.',
      'Grilling by the sea is common during weekend gatherings.',
      'Simple sides keep the focus on the fish and marinade.',
    ],
    images: [
      'https://images.unsplash.com/photo-1559847844-d721426d6edc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80',
    ],
    prepTimeMin: 25,
    cookTimeMin: 18,
    servings: 4,
    skillLevel: 'intermediate',
    ingredients: [
      { name: 'Fish fillets', amount: '700 g' },
      { name: 'Lemon or lime juice', amount: '1/3 cup' },
      { name: 'Garlic paste', amount: '1 tbsp' },
      { name: 'Herb mix', amount: '1/2 cup' },
      { name: 'Olive oil', amount: '3 tbsp' },
    ],
    steps: [
      {
        title: 'Marinate fish',
        description: 'Coat fillets in citrus, garlic, and herbs.',
        duration: 15,
      },
      {
        title: 'Preheat grill',
        description: 'Heat grill until very hot for clean char marks.',
        duration: 5,
      },
      {
        title: 'Grill quickly',
        description: 'Cook fish just until flaky and lightly charred.',
        duration: 8,
      },
      {
        title: 'Finish and serve',
        description: 'Drizzle with fresh oil and additional herbs.',
        duration: 2,
      },
    ],
  },
  {
    name: 'Sweet Market Pastry',
    subtitle: 'Beloved bakery-style dessert bite',
    story:
      'Market pastries grew from trade routes and local ingredients, becoming affordable treats sold at bakeries and weekend food stalls.',
    funFacts: [
      'Many bakeries stamp pastries with decorative regional patterns.',
      'Some are traditionally paired with tea or strong coffee.',
      'Street vendors often sell them warm in the morning.',
    ],
    images: [
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1457666134378-6b77915bd5f2?auto=format&fit=crop&w=1200&q=80',
    ],
    prepTimeMin: 20,
    cookTimeMin: 25,
    servings: 10,
    skillLevel: 'beginner',
    ingredients: [
      { name: 'Flour', amount: '2 cups' },
      { name: 'Butter', amount: '120 g' },
      { name: 'Sugar', amount: '1/2 cup' },
      { name: 'Egg', amount: '1' },
      { name: 'Filling of choice', amount: '1 cup' },
    ],
    steps: [
      {
        title: 'Prepare dough',
        description: 'Mix flour, butter, and sugar into a soft pastry dough.',
        duration: 10,
      },
      {
        title: 'Shape and fill',
        description: 'Portion dough and add a small amount of filling.',
        duration: 8,
      },
      {
        title: 'Bake',
        description: 'Bake until lightly golden and crisp on edges.',
        duration: 20,
      },
      {
        title: 'Cool and glaze',
        description: 'Let cool and optionally glaze for shine.',
        duration: 5,
      },
    ],
  },
];

const expandCuisine = (cuisineCode: string): CuisineDish[] => {
  const seeds = CUISINE_SEEDS[cuisineCode] ?? FALLBACK_SEEDS;
  return seeds.slice(0, 5).map((seed) => seedToDish(cuisineCode, seed));
};

export const CUISINE_DISHES: CuisineDish[] = [
  ...expandCuisine('JP'),
  ...expandCuisine('MX'),
  ...expandCuisine('IN'),
  ...expandCuisine('IT'),
  ...expandCuisine('TH'),
  ...expandCuisine('MA'),
  ...expandCuisine('PE'),
  ...expandCuisine('GR'),
  ...expandCuisine('KR'),
  ...expandCuisine('LB'),
  ...expandCuisine('ET'),
  ...expandCuisine('VN'),
];

export const getCuisineDishes = (cuisineCode: string) =>
  CUISINE_DISHES.filter((dish) => dish.cuisineCode.toLowerCase() === cuisineCode.toLowerCase());

export const getCuisineDishById = (dishId: string) =>
  CUISINE_DISHES.find((dish) => dish.id === dishId);
