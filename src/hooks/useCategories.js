import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../config/api.config";
import { getErrorMessage } from "../config/errors";
import { setCategories } from "../features/categories.slice";

// Carga las categorias en el store (GET /categories) y las devuelve.
// Las usan los filtros y los select de recetas y la page de administracion de categorias
// (que es la unica que lee categoriesLoading)
export const useCategories = () => {
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');

  const categories = useSelector((state) => state.categories.items);
  const dispatch = useDispatch();

  useEffect(() => {
    api.get('/categories')
      .then((response) => {
        dispatch(setCategories(response.data.categories));
      })
      .catch((error) => {
        setCategoriesError(getErrorMessage(error));
      })
      .finally(() => {
        setCategoriesLoading(false);
      });
  }, [dispatch]);

  return { categories, categoriesError, categoriesLoading };
};
