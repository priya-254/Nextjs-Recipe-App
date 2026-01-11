import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">

      {/* 1. Hero Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800 leading-tight">
            About <span className="text-green-600">Our Recipe World</span>
          </h1>
          <p className="mt-4 text-gray-600">
            We are passionate about helping people cook delicious, healthy,
            and easy meals every day. Our platform brings together a collection
            of carefully curated recipes for all skill levels.
          </p>

          <Link
            href="/"
            className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
          >
            Explore Recipes
          </Link>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://cdn.dummyjson.com/recipe-images/2.webp"
            alt="About cooking"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* 2. Mission Section */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-600">
          Our mission is to make cooking simple, enjoyable, and accessible
          for everyone. Whether you are a beginner or a professional chef,
          our recipes guide you step-by-step toward perfect results.
        </p>
      </section>

      {/* 3. Why Choose Us */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-2 text-green-600">
              Easy Recipes
            </h3>
            <p className="text-gray-600">
              Simple instructions that anyone can follow without stress.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-2 text-green-600">
              Healthy Choices
            </h3>
            <p className="text-gray-600">
              Balanced meals made with nutritious and fresh ingredients.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-2 text-green-600">
              Trending Recipes
            </h3>
            <p className="text-gray-600">
              Discover the most popular and loved recipes by our community.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Call to Action */}
      <section className="bg-green-600 rounded-2xl text-center py-10 text-white">
        <h2 className="text-2xl font-bold mb-3">
          Ready to Start Cooking?
        </h2>
        <p className="mb-6">
          Explore hundreds of delicious recipes and bring joy to your kitchen.
        </p>
        <Link
          href="/"
          className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          View Recipes
        </Link>
      </section>

    </main>
  );
}
