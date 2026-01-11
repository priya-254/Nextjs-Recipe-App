export default function RecipeDetail() {
  const recipe = {
    id: 1,
    name: "Classic Margherita Pizza",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella cheese",
      "Fresh basil leaves",
      "Olive oil",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Preheat the oven to 475°F (245°C).",
      "Roll out the pizza dough and spread tomato sauce evenly.",
      "Top with slices of fresh mozzarella and fresh basil leaves.",
      "Drizzle with olive oil and season with salt and pepper.",
      "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
      "Slice and serve hot.",
    ],
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    caloriesPerServing: 300,
    tags: ["Pizza", "Italian"],
    userId: 166,
    image: "https://cdn.dummyjson.com/recipe-images/1.webp",
    rating: 4.6,
    reviewCount: 98,
    mealType: ["Dinner"],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Image */}
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full rounded-2xl shadow-lg"
        />

        {/* Content */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{recipe.name}</h1>

          {/* Rating */}
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={i < Math.round(recipe.rating) ? "text-yellow-500" : "text-gray-300"}
              >
                ★
              </span>
            ))}
            <span className="ml-2 text-gray-600 text-sm">
              {recipe.rating} ({recipe.reviewCount} reviews)
            </span>
          </div>

          {/* Metadata */}
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
            <p><strong>Prep Time:</strong> {recipe.prepTimeMinutes} mins</p>
            <p><strong>Cook Time:</strong> {recipe.cookTimeMinutes} mins</p>
            <p><strong>Servings:</strong> {recipe.servings}</p>
            <p><strong>Calories:</strong> {recipe.caloriesPerServing} kcal</p>
            <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
            <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {recipe.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Ingredients */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ingredients</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </section>

      {/* Instructions */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Instructions</h2>
        <ol className="list-decimal list-inside space-y-3 text-gray-700">
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
