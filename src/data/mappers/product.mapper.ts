import { ProductApiResponse, ProductMeasurementApiResponse } from '../../domain/interfaces';
import { 
  ProductModel, 
  Size, 
  Measurement, 
  ProductCategory
} from '../../domain/models';

export class ProductMapper {
  public static toDomainModel(apiResponse: ProductApiResponse): ProductModel {
    return {
      id: apiResponse.id || '',
      brandCode: apiResponse.brandCode || '',
      productCode: apiResponse.productCode || '',
      name: apiResponse.productName || '',
      isActive: apiResponse.isActive ?? false,
      category: ProductMapper.mapCategory(apiResponse.garmentType),
      sizes: ProductMapper.mapSizesFromMeasurements(apiResponse.productMeasurements || []),
      measurements: ProductMapper.mapMeasurementsFromProduct(apiResponse),
      imageUrl: ProductMapper.getFirstImageUrl(apiResponse.productImages),
      description: '',
      garmentType: apiResponse.garmentType,
      productGenderType: apiResponse.productGenderType,
      status: apiResponse.status,
      display: apiResponse.display,
      productMeasurements: apiResponse.productMeasurements,
    };
  }

  private static mapCategory(garmentType: string): ProductCategory {
    const categoryMap: Record<string, ProductCategory> = {
      'tops': 'tops',
      'shirt': 'tops',
      'shirts': 'tops',
      't-shirt': 'tops',
      't-shirts': 'tops',
      'blouse': 'tops',
      'pants': 'pants',
      'trousers': 'pants',
      'jeans': 'pants',
      'shorts': 'pants',
      'bras': 'bras',
      'bra': 'bras',
    };
    
    return categoryMap[garmentType?.toLowerCase()] || 'general';
  }

  private static mapSizesFromMeasurements(measurements: ProductMeasurementApiResponse[]): Size[] {
    return measurements.map((measurement, index) => ({
      id: `size-${index}`,
      label: measurement.productSize,
      value: measurement.productSize,
      isAvailable: true,
    }));
  }

  private static mapMeasurementsFromProduct(apiResponse: ProductApiResponse): Measurement[] {
    const measurements: Measurement[] = [];
    
    if (apiResponse.display?.chest) {
      measurements.push({
        type: 'chest',
        min: 0,
        max: 200,
        unit: 'cm',
      });
    }
    
    if (apiResponse.display?.waist) {
      measurements.push({
        type: 'waist',
        min: 0,
        max: 200,
        unit: 'cm',
      });
    }
    
    if (apiResponse.display?.hip) {
      measurements.push({
        type: 'hips',
        min: 0,
        max: 200,
        unit: 'cm',
      });
    }
    
    return measurements;
  }

  private static getFirstImageUrl(images: { src: string }[] | undefined): string | undefined {
    if (!images || images.length === 0) return undefined;
    const firstWithSrc = images.find(img => img.src && img.src.length > 0);
    return firstWithSrc?.src;
  }

  public static createDefaultProduct(): ProductModel {
    return {
      id: '',
      brandCode: '',
      productCode: '',
      name: '',
      isActive: false,
      category: 'general',
      sizes: [],
      measurements: [],
    };
  }
}

