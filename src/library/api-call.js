import axios from "axios"


async function getRecipes(){
    try{
        const response =await axios.get("https://dummyjson.com/recipes");

        return(response.data.recipes)
    }
    catch(error){
        console.log(error)
    }
}


async function getRecipesById(){
    try{
        const response =await axios.get("https://dummyjson.com/recipes");

        return(response.data.recipes)
    }
    catch(error){
        console.log(error)
    }
}

export {getRecipes};