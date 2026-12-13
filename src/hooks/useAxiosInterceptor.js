import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { api } from "../config/api.config";
import { logout } from "../features/auth.slice";

// Si el back responde 401 (token vencido, dura 1 hora) se cierra la sesion y se vuelve al login
export const useAxiosInterceptor = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response, // las respuestas exitosas pasan sin tocar
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          dispatch(logout());
          toast.error('Tu sesión venció. Ingresá de nuevo.');
          navigate('/login', { replace: true });
        }
        return Promise.reject(error);
      }
    );


    return () => api.interceptors.response.eject(interceptor);
  }, [navigate, dispatch]);
};
