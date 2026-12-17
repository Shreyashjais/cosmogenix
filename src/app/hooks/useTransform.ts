
import api from "@/lib/apiFetch";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { useRef } from "react";

type Method = "post" | "put" | "patch" | "delete";

type MutationPayload = {
  data?: unknown;
  id?: string | number;
  params?: Record<string, string | number | boolean>;
};

export default function useTransform<T = unknown>(
  url: string,
  options: UseMutationOptions<T, Error, MutationPayload> = {}
) {
  const methodRef = useRef<Method>("post");

  const mutation = useMutation<T, Error, MutationPayload>({
    mutationFn: async ({ data, id, params }) => {
      const finalUrl =
        id !== undefined && id !== null
          ? `${url}/${id}`
          : url;

      const config = { params };

      switch (methodRef.current) {
        case "post":
          return (await api.post(finalUrl, data, config)).data;
        case "put":
          return (await api.put(finalUrl, data, config)).data;
        case "patch":
          return (await api.patch(finalUrl, data, config)).data;
        case "delete":
          return (await api.delete(finalUrl, config)).data;
        default:
          throw new Error("Invalid HTTP method");
      }
    },
    ...options,
  });

  const create = (payload: MutationPayload) => {
    methodRef.current = "post";
    return mutation.mutateAsync(payload);
  };

  const update = (id: string | number, data: unknown) => {
    methodRef.current = "put";
    return mutation.mutateAsync({ id, data });
  };

  const patch = (id: string | number, data: unknown) => {
    methodRef.current = "patch";
    return mutation.mutateAsync({ id, data });
  };

  const remove = (id: string | number) => {
    methodRef.current = "delete";
    return mutation.mutateAsync({ id });
  };

  return {
    create,
    update,
    patch,
    remove,
    ...mutation,
  } as const;
}
