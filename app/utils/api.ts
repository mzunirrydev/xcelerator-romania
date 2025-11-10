export class Api {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_URL || "";
  }

  private async fetch<T>(endpoint: string, options: RequestInit): Promise<T> {
    const url = `${this.baseUrl}/api/presentation-builder/${endpoint}`;
    console.log("url: ", url);

    const config: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      console.error(`API error: ${response.status} ${response.statusText}`);

      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  public get(endpoint: string) {
    return this.fetch(endpoint, { method: "GET" });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public post(endpoint: string, body: any) {
    return this.fetch(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    });
  }
}

export const Fetch = new Api();
