import { useQuery } from "@tanstack/react-query";
import { getRecipes } from "../shared/api/recipesApi";
import { QK } from "./queryKeys";

export const useRecipes = (params) => useQuery({
    queryFn:  () => getRecipes(params),
    queryKey: QK.RECIPES.GET(params),
})