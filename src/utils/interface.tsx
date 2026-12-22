//Product Card
export interface Product {
  title: string;
  thumbnail: string;

  rating?: number;
  variantId: string;

  wishlisted?: boolean;

  price: number;
  price_after_discount: number;

  percent_off?: number;

  sold_count?: number;

  small_description?: string;

  slug: string;
  description?:string;

  category?: string;

  id: string;
  inStock: boolean;
}
  export interface ProductBenefit {
    title: string;
    description: string;
  }
  
  export interface ProductShipping {
    estimated_delivery: string;
    free_shipping_threshold: number;
  }
  
  export interface ProductData {
    id: string;
  
    slug: string;
  
    title: string;
    variantId: string;
  
    description: string;
  
    thumbnail: string;
  
    images: string[];
  
    price: number;
  
    price_after_discount: number;
  
    percent_off?: number;
  
    rating?: number;
  
    sold_count?: number;
  
    stock?: number;
  
    category?: string;
    inStock:boolean
  }

  
  //Service
  export interface ServiceBenefit {
    title: string;
    description: string;
  }
  
  export interface IServiceTechnology {
    title: string;
    description: string;
    image: string;
    points: string[];
  }
  
  export interface IServiceProcess {
    title: string;
    description: string;
  }
  
  export interface ServiceFAQ {
    question: string;
    answer: string;
  }
  
  export interface ServiceReview {
    name: string;
    rating: number;
    review: string;
  }
  
  export interface ServiceData {
    id: number;
    slug: string;
    title: string;
    category: string[];
  
    image: string;
  
    shortDescription: string;
  
    duration: string;
    sessions: string;
    downtime: string;
  
    overview: string;
  
    benefits: ServiceBenefit[];
  
    technology: IServiceTechnology;
  
    idealFor: string[];
  
    process: IServiceProcess[];
  
    faqs: ServiceFAQ[];
  
    reviews: ServiceReview[];
  
    relatedServices: string[];
  }

  //Reviews
  export interface PatientStory {
    id: number;
    name: string;
    age: number;
    treatment: string;
    duration: string;
    review: string;
  }