import Link from "next/link";
import Image from "next/image";
import { getRecipes } from "@/library/api-call";

export default async function CategoryPage() {
  const recipes = await getRecipes();

  // Group recipes by category
  const categoryMap = {};

  recipes.forEach((recipe) => {
    if (!categoryMap[recipe.category]) {
      categoryMap[recipe.category] = [];
    }
    categoryMap[recipe.category].push(recipe);
  });

  const categories = Object.keys(categoryMap);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">

      {/* Heading */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-800">
          Recipe <span className="text-green-600">Categories</span>
        </h1>
        <p className="mt-4 text-gray-600">
          Explore recipes by category with detailed insights
        </p>
      </section>

      {/* Category Grid */}
      <section className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {categories.map((category) => {
          const items = categoryMap[category];
          const topRecipe = items[0];

          return (
            <div
              key={category}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              {/* Category Image */}
              <Image
                src={topRecipe.image}
                alt={category}
                width={400}
                height={300}
                className="w-full h-44 object-cover"
              />

              {/* Category Content */}
              <div className="p-6 space-y-3">
                <h2 className="text-xl font-bold capitalize text-gray-800">
                  {category}
                </h2>

                <p className="text-sm text-gray-600">
                  Discover delicious {category} recipes crafted for everyday
                  cooking and special occasions.
                </p>

                <div className="flex justify-between text-sm text-gray-500">
                  <span>🍽 {items.length} Recipes</span>
                  <span>⭐ {topRecipe.rating}</span>
                </div>

                <Link
                  href={`/categories/${category}`}
                  className="inline-block mt-3 bg-green-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-green-700"
                >
                  View Recipes
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
