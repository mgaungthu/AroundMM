export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    // add other fields if your API returns them
  };
}

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  username: string;
  bio: string | null;
  website: string | null;
  email: string;
  phone_code: string | null;
  phone: string | null;
  country_code: string | null;
  country: string | null;
  language_id: number | null;
  image: string;
  address_one: string | null;
  address_two: string | null;
  state: string | null;
  city: string | null;
  zip_code: string | null;
  status: number;
  joined_at: string; // ISO date string
  views: number;
  follower: number;
  following: number;
  social_links: string[]; // array of URLs
}


export type Category = { id: string; listing_category_id: string;language_id:string; icon?: string ; name: string };
export interface Review {id:number;user_id:number;username:string;image:string;rating:5;review:string;created_at:string}

export type Listing = {
  id: number;
  listing_id:number;
  listing_title:string;
  listing_slug:string;
  title: string;
  address: string;
  thumbnail: string | null;
  created_at: string;
  slug: string;
  average_rating: number;
  lat: string;
  long: string;
  categories: string; // e.g. "Restaurants and Bars"
  phone:number;
  city_id: number;
  country_id: number;
  state_id: number;
  status: number;
  is_active: number;
  purchase_package_id: number;
  user_id: number;
  email:string;
  description:string;
  get_reviews?:Review[];
  user?: { firstname?: string; lastname?: string; username?: string };
};


export type ListingHour = { id: number; working_day: string; start_time: string; end_time: string };
export type ListingSocial = { id: number; social_icon: string; social_url: string };
export type ListingPackageFlags = {
  id: number;
  package_id: number;
  is_video: 1 | 0;
  is_product: 1 | 0;
  is_whatsapp: 1 | 0;
  is_messenger: 1 | 0;
};

export type ListingImage = { id: number; listing_image: string };
export type ListingProduct = {
  id: number;
  product_title: string;
  product_price: number;
  product_description: string;
  product_thumbnail: string;
  product_image: string[];
};

export type ListingDetail = Listing & {
  current_url: string;
  total_listing_views: number;
  reviewDone: 0 | 1;
  whatsapp_number: string | null;
  replies_text: string | null;
  body_text: string | null;
  listing_images: ListingImage[];
  listing_amenities: any[];
  get_products: ListingProduct[];
  get_business_hour: ListingHour[];
  get_social_info: ListingSocial[];
  dynamic_form: any | null;
  package: ListingPackageFlags;
  user: {
    id: number;
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    country: string | null;
    phone_code: string | null;
    phone: string | null;
    image: string;
    cover_image: string;
    follower_count: number;
    total_listings_an_user: number;
    social_links: any[];
    created_at: string;
  };
};


export type Paginated<T> = { data: T[]; page: number; pageSize: number; total: number };