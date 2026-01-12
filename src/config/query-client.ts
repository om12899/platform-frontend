import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";

export const client = new QueryClient({
  queryCache: new QueryCache({}),
  mutationCache: new MutationCache({
    onSuccess: (mutation) => {
      // @ts-expect-error quick fix
      if (mutation.message) {
        // @ts-expect-error quick fix
        toast.success(mutation.message);
      }
      return mutation;
    },
    onError: (mutation) => {
      // @ts-expect-error quick fix
      if (mutation.response?.data.message) {
        // @ts-expect-error quick fix
        toast.error(mutation.response.data.message);
      } else if (mutation.message) {
        toast.error(mutation.message);
      }
      return mutation;
    },
  }),
});
