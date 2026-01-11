import { getRecipes } from "@/library/api-call";
import Link from "next/link";
import Image from "next/image";

export default async function RecipeCard() {

  const recipe =await getRecipes();

  return (
   <div className="max-w-7xl mx-auto mt-5">
    <div className="grid grid-cols-4 gap-3 space-x-3">
      {
        recipe.map(
          (recipe)=>{
            return(
               <div className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden transition">
      {/* Image */}
      <Link href={`/recipes/${recipe.id}`}>
      <Image
        width={300}
        height={300}
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-48 object-cover"
      />
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Recipe Name */}
        <h3 className="text-lg font-semibold text-gray-800">{recipe.name}</h3>

        {/* Rating */}
        <div className="flex items-center mt-2">
          {/* Stars */}
          
          <span className="ml-2 text-sm text-gray-600">{recipe.rating}</span>
        </div>
      </div>
    </div>
            )
          }
        )
      }
    </div>
   </div>
  );
}
