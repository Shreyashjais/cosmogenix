import "server-only";
import axios, {
  AxiosError,
} from "axios";
// import { cookies} from "next/headers";
import API_BASE_URL from "@/constants/base-url";



const BASE_URL = API_BASE_URL;

if (!BASE_URL) {
  throw new Error("API base URL is not defined");
}

function handleError(error: AxiosError): null {
  const status = error.response?.status;
  const data = error.response?.data;

  console.error("[SSR GET WARNING]", {
    status,
    data,
    url: error.config?.url,
  });

  return null;
}


const ssrAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

ssrAxios.interceptors.request.use(async (config) => {
  // const cookieStore = await cookies();
  // const token = cookieStore.get("token")?.value;

  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }

  return config;
});

ssrAxios.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  }
);

export async function ssrGet<T>(
  url: string,
  query?: Record<string, string | number | undefined>
): Promise<T | null> {
  try {
    const res = await ssrAxios.get<T>(url, { params: query });
    return res.data;
  } catch {
    return null;
  }
}
