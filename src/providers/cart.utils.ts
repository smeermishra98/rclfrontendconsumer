
import { PrefixApi } from "../slice/PrefixApi";

const parseResponse = async (response: any) => {
  if (response.status === 204 || response.status === 205) {
    return null;
  }
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.indexOf('application/json') !== -1) {
    return response.json();
  } else {
    return response.text();
  }
}

// custom fetch implementation to handle errors
export const fetcher = async (method: string, url: string, token?: string, data?: any, signal?: AbortSignal | null) => {

  let options: RequestInit = {
    method,
    headers: {},
  };
  if (token && options.headers) {
    options.headers["Authorization"] = `Token ${token}`;
  }
  if (data) {
    if (data instanceof FormData) {
      options.body = data;
    }
    else if (typeof data === 'object' && options.headers) {
      options.body = JSON.stringify(data);
      options.headers['Content-Type'] = 'application/json';
    }
  }
  if (signal) {
    options.signal = signal
  }
  // console.log(options)
  const response = await fetch(`${PrefixApi}${url}`, options);
  if (response.status >= 200 && response.status < 300) {
    return parseResponse(response);
  } else if (response.status === 401 || response.status === 403) {
    // Unauthenticated or Unauthorized
    throw new Error("Unauthenticated");
  } else if (response.status >= 500) {
    // Server error
    throw new Error("Server error");
  } else {
    // Other error
    const error = new Error(response.statusText);
    (error as any).response = await parseResponse(response);
    throw error;
  }
};