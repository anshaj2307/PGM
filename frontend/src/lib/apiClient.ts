/**
 * API Client
 * 
 * Industry-level API client with retry logic, error handling,
 * request/response interceptors, and type safety
 */

import { logger } from './logger';
import { ErrorHandler, CustomError, ErrorCode } from './errors';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface ApiRequestConfig {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  defaultHeaders: Record<string, string>;
}

class ApiClient {
  private config: ApiClientConfig;
  private requestInterceptors: Array<(config: RequestInit) => RequestInit> = [];
  private responseInterceptors: Array<(response: Response) => Response> = [];

  constructor(config: Partial<ApiClientConfig> = {}) {
    this.config = {
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
      timeout: 30000,
      retries: 3,
      retryDelay: 1000,
      defaultHeaders: {
        'Content-Type': 'application/json',
      },
      ...config,
    };
  }

  /**
   * Add request interceptor
   */
  addRequestInterceptor(interceptor: (config: RequestInit) => RequestInit): void {
    this.requestInterceptors.push(interceptor);
  }

  /**
   * Add response interceptor
   */
  addResponseInterceptor(interceptor: (response: Response) => Response): void {
    this.responseInterceptors.push(interceptor);
  }

  /**
   * Make GET request
   */
  async get<T>(endpoint: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('GET', endpoint, undefined, config);
  }

  /**
   * Make POST request
   */
  async post<T>(endpoint: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('POST', endpoint, data, config);
  }

  /**
   * Make PUT request
   */
  async put<T>(endpoint: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', endpoint, data, config);
  }

  /**
   * Make DELETE request
   */
  async delete<T>(endpoint: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint, undefined, config);
  }

  /**
   * Make PATCH request
   */
  async patch<T>(endpoint: string, data?: any, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, data, config);
  }

  /**
   * Core request method with retry logic
   */
  private async request<T>(
    method: string,
    endpoint: string,
    data?: any,
    config?: ApiRequestConfig
  ): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`;
    const timeout = config?.timeout || this.config.timeout;
    const retries = config?.retries || this.config.retries;
    const retryDelay = config?.retryDelay || this.config.retryDelay;

    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const requestConfig = this.buildRequestConfig(method, data, config);
        const response = await this.makeRequest(url, requestConfig, timeout);
        
        return await this.handleResponse<T>(response);
      } catch (error) {
        lastError = error as Error;
        
        if (attempt < retries && this.shouldRetry(error as Error)) {
          logger.warn(`Request failed, retrying in ${retryDelay}ms (attempt ${attempt + 1}/${retries})`, {
            action: 'api_retry',
          }, {
            endpoint,
            method,
            attempt: attempt + 1,
          });
          
          await this.delay(retryDelay * Math.pow(2, attempt)); // Exponential backoff
        } else {
          break;
        }
      }
    }

    return this.handleError(lastError || new Error('Request failed'));
  }

  /**
   * Build request configuration
   */
  private buildRequestConfig(method: string, data?: any, config?: ApiRequestConfig): RequestInit {
    let requestConfig: RequestInit = {
      method,
      headers: {
        ...this.config.defaultHeaders,
        ...config?.headers,
      },
    };

    if (data) {
      requestConfig.body = JSON.stringify(data);
    }

    if (config?.signal) {
      requestConfig.signal = config.signal;
    }

    // Apply request interceptors
    for (const interceptor of this.requestInterceptors) {
      requestConfig = interceptor(requestConfig);
    }

    return requestConfig;
  }

  /**
   * Make HTTP request with timeout
   */
  private async makeRequest(url: string, config: RequestInit, timeout: number): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  /**
   * Handle response
   */
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    // Apply response interceptors
    let processedResponse = response;
    for (const interceptor of this.responseInterceptors) {
      processedResponse = interceptor(processedResponse);
    }

    if (!processedResponse.ok) {
      throw new Error(`HTTP ${processedResponse.status}: ${processedResponse.statusText}`);
    }

    const data = await processedResponse.json();
    
    return {
      success: true,
      data: data.data || data,
      message: data.message,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Handle error
   */
  private handleError(error: Error): ApiResponse<never> {
    const appError = ErrorHandler.handle(error, 'ApiClient');
    
    logger.error('API request failed', error, {
      action: 'api_request',
    });

    return {
      success: false,
      error: appError.message,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Determine if request should be retried
   */
  private shouldRetry(error: Error): boolean {
    // Retry on network errors, timeouts, and 5xx status codes
    if (error.name === 'AbortError') return true; // Timeout
    if (error.message.includes('Failed to fetch')) return true; // Network error
    if (error.message.includes('HTTP 5')) return true; // Server errors
    
    return false;
  }

  /**
   * Delay utility
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Add default interceptors
apiClient.addRequestInterceptor((config) => {
  // Add authentication token if available
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
  }
  return config;
});

apiClient.addResponseInterceptor((response) => {
  // Handle authentication errors
  if (response.status === 401) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
  }
  return response;
});

// Export utility functions
export const createApiResponse = <T>(
  success: boolean,
  data?: T,
  error?: string,
  message?: string
): ApiResponse<T> => ({
  success,
  data,
  error,
  message,
  timestamp: new Date().toISOString(),
});
