interface RequestOptions<TBody = unknown> {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: TBody;
  headers?: Record<string, string>;
}

export abstract class HttpService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async get<TResponse>(
    path: string,
    options?: Omit<RequestOptions, 'body' | 'method'>,
  ): Promise<TResponse> {
    return this.request<undefined, TResponse>(path, { method: 'GET', ...options });
  }

  async post<TBody, TResponse>(
    path: string,
    body: TBody,
    options?: Omit<RequestOptions, 'body' | 'method'>,
  ): Promise<TResponse> {
    return this.request<TBody, TResponse>(path, { method: 'POST', body, ...options });
  }

  private async request<TBody, TResponse>(
    path: string,
    options: RequestOptions<TBody>,
  ): Promise<TResponse> {
    const { method = 'GET', body, headers = {} } = options;

    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText} — ${path}`);
    }

    return response.json() as Promise<TResponse>;
  }
}
