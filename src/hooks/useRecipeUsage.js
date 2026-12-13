import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../config/api.config";
import { getErrorMessage } from "../config/errors";
import { setManualCount } from "../features/recipes.slice";

// Cuenta las recetas del cliente sin bajarlas: pide una sola por pagina (limit=1)
// y asi totalPages es igual a la cantidad total.
// plus: cuenta solo las manuales (se guarda en el store, lo lee tambien NewRecipe).
// premium: cuenta todas (solo la usa el informe, queda local).
export const useRecipeUsage = (plan) => {
  const [totalCount, setTotalCount] = useState(0);
  const [loadedPlan, setLoadedPlan] = useState(null);
  const [usageError, setUsageError] = useState('');

  const manualCount = useSelector((state) => state.recipes.manualCount);
  const dispatch = useDispatch();

  useEffect(() => {
    const params = plan === 'premium' ? { limit: 1 } : { origin: 'manual', limit: 1 };

    api.get('/recipes', { params })
      .then((response) => {
        const { recipes, totalPages } = response.data;
        // Sin recetas el back puede devolver totalPages en 0 o en 1: la lista vacia manda
        const count = recipes.length === 0 ? 0 : totalPages;

        if (plan === 'premium') {
          setTotalCount(count);
        } else {
          dispatch(setManualCount(count));
        }
        setUsageError('');
      })
      .catch((error) => {
        setUsageError(getErrorMessage(error));
      })
      .finally(() => {
        setLoadedPlan(plan);
      });
  }, [plan, dispatch]);

  // Cargando hasta que responda el pedido del plan actual (tambien cuando el plan cambia)
  const usageLoading = loadedPlan !== plan;
  const used = plan === 'premium' ? totalCount : manualCount;

  return { used, usageLoading, usageError };
};
