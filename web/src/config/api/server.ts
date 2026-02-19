import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";

type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

type ServerAPIOptions = {
  method?: Method;
  url: string;
  data?: any;
  params?: Record<string, any>;
  revalidate?: number;
};

const mutationsArray = ["POST", "PUT", "DELETE", "PATCH"];

async function handleResponse(response: Response) {
    if (response.status === 401) {
        let errorData;
        try {
            errorData = await response.clone().json();
        } catch (e) {
            return response;
        }

        if (errorData.code === "SESSION_INVALIDATED") {
            redirect("/login");
        }
    }
    return response;
}

export async function useServerAPI({
  method = "GET",
  url,
  data,
  params,
  revalidate,
}: ServerAPIOptions) {
  const session = await getServerSession(nextAuthOptions);
  const apiUrl = `${process.env.API_URL}`;

  if (method === "GET") {
    const response = await fetch(`${apiUrl}/${url}?${new URLSearchParams(params || {})}`, {
      headers: {
        Authorization: `Bearer ${session?.accessToken}`,
      },
      cache: "default",
      next: { tags: [url], revalidate },
    });
    return handleResponse(response);
  } else if (mutationsArray.includes(method)) {
    const response = await fetch(`${apiUrl}/${url}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response)
  }
}
