import { getRecipes } from "@/library/api-call";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const recipe = await getRecipes();

  const TopRecipes = recipe.slice(0, 4);
  const FeaturedRecipes = recipe.slice(4, 8);
  const traindingRecipes = recipe.slice(8, 12);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* 1. Top Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Content */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800 leading-tight">
            Cook Delicious Recipes{" "}
            <span className="text-green-600">Everyday</span>
          </h1>
          <p className="mt-4 text-gray-600">
            Discover easy-to-follow recipes, healthy choices, and tasty delights
            for all occasions. Let’s make cooking fun and simple!
          </p>
          <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700">
            Explore Recipes
          </button>
        </div>
        {/* Right: Image */}
        <div>
          <img
            src="https://cdn.dummyjson.com/recipe-images/6.webp"
            alt="Cooking"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* 2. Best Recipes */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Best Recipes</h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {TopRecipes.map((item) => {
            return (
              <div className="bg-white rounded-2xl shadow hover:shadow-lg p-4">
                <Link href={`/recipes/${item.id}`}>
                  <Image
                    width={300}
                    height={300}
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                </Link>
                <h3 className="text-lg font-semibold"> {item.name}</h3>
                <p className="text-sm text-gray-500">{item.rating}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Recipes */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Featured Recipes
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {FeaturedRecipes.map((item) => {
            return (
              <div className="bg-white rounded-2xl shadow hover:shadow-lg p-4">
                <Link href={`/recipes/${item.id}`}>
                  <Image
                    width={300}
                    height={300}
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                </Link>
                <h3 className="text-lg font-semibold"> {item.name}</h3>
                <p className="text-sm text-gray-500">{item.rating}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Trending Recipes */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Trending Recipes
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {traindingRecipes.map((item) => {
            return (
              <div className="bg-white rounded-2xl shadow hover:shadow-lg p-4">
                <Link href={`/recipes/${item.id}`}>
                  <Image
                    width={300}
                    height={300}
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                </Link>
                <h3 className="text-lg font-semibold"> {item.name}</h3>
                <p className="text-sm text-gray-500">{item.rating}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
