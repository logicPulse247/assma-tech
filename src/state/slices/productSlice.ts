import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProductModel, ProductRecommendation, WidgetConfig } from '../../domain/models';
import { apiService } from '../../data/services/api.service';
import { ProductMapper } from '../../data/mappers/product.mapper';

interface ProductState {
  product: ProductModel | null;
  recommendation: ProductRecommendation | null;
  widgetConfig: WidgetConfig | null;
  isLoading: boolean;
  error: string | null;
  isProductActive: boolean;
}

const initialState: ProductState = {
  product: null,
  recommendation: null,
  widgetConfig: null,
  isLoading: false,
  error: null,
  isProductActive: false,
};

export const fetchProduct = createAsyncThunk(
  'product/fetchProduct',
  async ({ brandCode, productCode }: { brandCode: string; productCode: string }, { rejectWithValue }) => {
    try {
      console.log('[productSlice] Fetching product:', brandCode, productCode);
      const response = await apiService.getProductForWidget(brandCode, productCode);
      
      console.log('[productSlice] API Response:', response);
      
      if (!response.success || !response.data) {
        console.error('[productSlice] Response failed:', response.error);
        return rejectWithValue(response.error || 'Failed to fetch product');
      }
      
      console.log('[productSlice] Raw API data - isActive:', response.data.isActive);
      
      const product = ProductMapper.toDomainModel(response.data);
      
      console.log('[productSlice] Mapped product:', {
        name: product.name,
        isActive: product.isActive,
        brandCode: product.brandCode
      });
      
      return product;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('[productSlice] Error:', errorMessage);
      return rejectWithValue(errorMessage);
    }
  }
);

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProduct: (state, action: PayloadAction<ProductModel>) => {
      state.product = action.payload;
      state.isProductActive = action.payload.isActive;
    },
    setRecommendation: (state, action: PayloadAction<ProductRecommendation>) => {
      state.recommendation = action.payload;
    },
    setWidgetConfig: (state, action: PayloadAction<WidgetConfig>) => {
      state.widgetConfig = action.payload;
    },
    clearProduct: (state) => {
      state.product = null;
      state.recommendation = null;
      state.isProductActive = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.product = action.payload;
        state.isProductActive = action.payload.isActive;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isProductActive = false;
      });
  },
});

export const { setProduct, setRecommendation, setWidgetConfig, clearProduct, clearError } = productSlice.actions;
export default productSlice.reducer;

