// source=src\api\legacy-client.ts（冻结 tag v0.3.86-20260926）
// @entry M01.F05.I02
//   apiClient / identityClient 请求拦截器：注入 Authorization: Bearer <token>
//   响应拦截器：401 调 unauthorizedHandler（路由守卫跳 /login）
apiClient.interceptors.request.use((config) => {
  if (!config.baseURL) config.baseURL = getApiBaseUrl() || "";
  if (currentToken) config.headers.set("Authorization", `Bearer ${currentToken}`);
  return config;
});
identityClient.interceptors.request.use((config) => {
  if (currentToken) config.headers.set("Authorization", `Bearer ${currentToken}`);
  return config;
});
for (const client of [apiClient, identityClient]) {
  client.interceptors.response.use(
    (r) => r,
    (err: unknown) => {
      if (err instanceof AxiosError && err.response?.status === 401)
        unauthorizedHandler?.();
      return Promise.reject(err);
    },
  );
}