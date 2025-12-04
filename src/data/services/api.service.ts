import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { ApiResponse, ProductApiResponse, RecommendationRequest, RecommendationResponse } from '../../domain/interfaces';

export class ApiService {
  private static instance: ApiService;
  private axiosInstance: AxiosInstance;
  private readonly baseUrl = import.meta.env.VITE_API_BASE_URL;
  private readonly apiKey = import.meta.env.VITE_API_KEY;

  private constructor() {
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        'SAIZ-API-KEY': this.apiKey,
      },
      timeout: 30000,
    });

    this.axiosInstance.interceptors.request.use(
      (config) => {
        console.log(`[API] Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[API] Request error:', error);
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response) => {
        console.log(`[API] Response: ${response.status}`);
        return response;
      },
      (error) => {
        console.error('[API] Response error:', error.response?.status, error.message);
        return Promise.reject(error);
      }
    );
  }

  public static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  public async getProductForWidget(
    brandCode: string,
    productCode: string
  ): Promise<ApiResponse<ProductApiResponse>> {
    try {
      const response: AxiosResponse<ProductApiResponse> = await this.axiosInstance.get(
        `/Product/GetProductForWidget/${brandCode}/${productCode}`
      );
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('[API] getProductForWidget error:', errorMessage);
      
      return {
        success: false,
        data: null,
        error: errorMessage,
      };
    }
  }

  public async getRecommendation(
    request: RecommendationRequest
  ): Promise<ApiResponse<RecommendationResponse>> {
    try {
      const response: AxiosResponse<RecommendationResponse> = await this.axiosInstance.post(
        '/Recommender/Recommendation',
        request
      );
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('[API] getRecommendation error:', errorMessage);
      
      return {
        success: false,
        data: null,
        error: errorMessage,
      };
    }
  }
}

export const apiService = ApiService.getInstance();
