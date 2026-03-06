import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if(error?.status >= 400 && error?.status < 500) return false;

        return failureCount < 2
      },

      staleTime: 1000 * 60 * 5,
    
    },

    mutations: {
        onError: (error: any) => {
            console.log(error)
        }
    }

    
  },

})