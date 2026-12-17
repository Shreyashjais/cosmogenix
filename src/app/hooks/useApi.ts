import api from "@/lib/apiFetch";
import {
  useQuery,
  useQueryClient,
  QueryKey,
  DefinedInitialDataOptions,
} from "@tanstack/react-query";

export type TUseApiResponse<T> = [
  T | undefined,
  boolean,
  string | null,
  () => void,
  (data: T | ((oldData: T | undefined) => T)) => void
];

export default function useApi<T>(
  url: string,
  params: Record<string, string | number | boolean> = {},
  options: Partial<DefinedInitialDataOptions<T, Error, T, QueryKey>> = {}
): TUseApiResponse<T> {
  const queryClient = useQueryClient();

  const queryKey: QueryKey = [url, params];

  const { data, isLoading, error, refetch } = useQuery<T, Error>({
    queryKey,
    queryFn: async () => {
      const res = await api.get<T>(url, { params });
      return res.data;
    },
    enabled: Boolean(url && (options.enabled ?? true)),
    ...options,
  });

  const updateData = (updater: T | ((oldData: T | undefined) => T)) => {
    queryClient.setQueryData<T>(queryKey, updater);
  };

  return [data, isLoading, error ? error.message : null, refetch, updateData];
}
