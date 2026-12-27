export type Role = "admin" | "seller" | "buyer";

export interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  thumbnail: string;
  sellerName: string;
  rating: number;
  totalSales?: number;
  fileType?: string;
}

export interface ProductDetail extends Product {
  sellerId: string;
  shortDescription: string;
  description: string;
  previewImages: string[];
  fileSize: string;
  tags: string[];
  reviewCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface Category {
  _id: string;
  name: string;
}

export interface Creator {
  _id: string;
  name: string;
  image?: string;
  productCount: number;
}

export interface Review {
  _id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  productName: string;
}

export interface ProductReview {
  _id: string;
  reviewerName: string;
  reviewerImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewEligibility {
  eligible: boolean;
  reason?: string;
  myReview?: { _id: string; rating: number; comment: string } | null;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface CreatorListResponse {
  creators: Creator[];
}

export interface ReviewListResponse {
  reviews: Review[];
}
export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface SellerApplication {
  _id: string;
  storeName: string;
  storeDescription: string;
  phone: string;
  portfolioUrl?: string;
  productTypes: string;
  status: ApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface SellerProfile {
  _id: string;
  name: string;
  image?: string;
  bio?: string;
  productCount: number;
}

export interface OrderSummaryData {
  _id: string;
  orderId: string;
  totalAmount: number;
  transactionId?: string;
  items: { productId: string; name: string }[];
}
export type PaymentStatus = "paid" | "pending" | "failed";
export type OrderStatus = "completed" | "processing" | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  thumbnail: string;
  price: number;
  sellerName: string;
}

export interface Order {
  _id: string;
  orderId: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
  paymentGateway?: string;
  validatedAt?: string;
}

export interface OrderListResponse {
  orders: Order[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface BuyerOverview {
  stats: {
    totalPurchases: number;
    totalSpent: number;
    downloadableProducts: number;
    totalReviews: number;
  };
  recentPurchases: {
    _id: string;
    orderId: string;
    createdAt: string;
    totalAmount: number;
    paymentStatus: PaymentStatus;
    orderStatus: OrderStatus;
    itemCount: number;
  }[];
  recentDownloads: {
    productId: string;
    name: string;
    thumbnail: string;
    accessedAt?: string;
  }[];
}

export interface MyReview {
  _id: string;
  productId: string;
  productName: string;
  productThumbnail: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewableProduct {
  productId: string;
  name: string;
  thumbnail: string;
}
export type ProductStatus = "pending" | "approved" | "rejected" | "archived";

export interface SellerProduct {
  _id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  previewImages: string[];
  price: number;
  discountPrice?: number;
  tags: string[];
  fileType: string;
  fileSize: string;
  status: ProductStatus;
  rejectionReason?: string;
  totalSales: number;
  rating: number;
  createdAt: string;
  updatedAt?: string;
}

export interface SellerProductListResponse {
  products: SellerProduct[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface SellerOverview {
  stats: {
    totalProducts: number;
    approvedProducts: number;
    pendingProducts: number;
    rejectedProducts: number;
    totalSales: number;
    estimatedEarnings: number;
    averageRating: number;
  };
  monthly: { month: string; sales: number; earnings: number }[];
  bestSelling: {
    productId: string;
    name: string;
    thumbnail: string;
    sales: number;
    earnings: number;
  }[];
}

export interface SaleRow {
  _id: string;
  orderId: string;
  productName: string;
  purchasedAt: string;
  quantity: number;
  grossSale: number;
  commission: number;
  netEarnings: number;
}

export interface SellerSalesResponse {
  sales: SaleRow[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface SellerEarningsResponse {
  totals: { gross: number; commission: number; net: number };
  history: SaleRow[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface SellerReviewRow {
  _id: string;
  productId: string;
  productName: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SellerReviewsResponse {
  reviews: SellerReviewRow[];
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface SellerProfileResponse {
  seller: SellerProfile;
  products: Product[];
}
export interface PageMeta {
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export type AccountStatus = "active" | "blocked";

export interface AdminOverview {
  stats: {
    totalUsers: number;
    totalSellers: number;
    totalBuyers: number;
    totalProducts: number;
    pendingApprovals: number;
    totalOrders: number;
    grossRevenue: number;
  };
  monthly: { month: string; sales: number; revenue: number }[];
  registrations: { month: string; users: number }[];
  categories: { name: string; value: number }[];
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  phone?: string;
  bio?: string;
  role: Role;
  status: AccountStatus;
  createdAt: string;
  isProtected?: boolean;
}

export interface AdminUserListResponse extends PageMeta {
  users: AdminUser[];
}

export interface AdminSellerApplication {
  _id: string;
  userName: string;
  userEmail: string;
  storeName: string;
  storeDescription: string;
  phone: string;
  productTypes: string;
  portfolioUrl?: string;
  status: ApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface AdminApplicationListResponse extends PageMeta {
  applications: AdminSellerApplication[];
}

export interface AdminProduct {
  _id: string;
  name: string;
  thumbnail: string;
  previewImages: string[];
  sellerName: string;
  category: string;
  price: number;
  discountPrice?: number;
  shortDescription: string;
  description: string;
  tags: string[];
  fileType: string;
  fileSize: string;
  status: ProductStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface AdminProductListResponse extends PageMeta {
  products: AdminProduct[];
}

export interface AdminOrder {
  _id: string;
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  items: { productId: string; name: string; price: number; sellerName: string }[];
  subtotal: number;
  discount: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
}

export interface AdminOrderListResponse extends PageMeta {
  orders: AdminOrder[];
}

export interface AdminPayment {
  _id: string;
  transactionId: string;
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  gateway: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  validatedAt?: string;
  gatewayStatus?: string;
  paymentMethod?: string;
}

export interface AdminPaymentListResponse extends PageMeta {
  payments: AdminPayment[];
}

export interface AdminReview {
  _id: string;
  reviewerName: string;
  productId: string;
  productName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AdminReviewListResponse extends PageMeta {
  reviews: AdminReview[];
}

export interface AiRecommendation {
  product: Product;
  reason: string;
}

export interface AiRecommendResponse {
  summary: string;
  recommendations: AiRecommendation[];
}
export interface WishlistResponse {
  products: Product[];
}

export type CouponType = "percent" | "fixed";
export type CouponState = "active" | "expired" | "disabled" | "exhausted";

export interface Coupon {
  _id: string;
  code: string;
  type: CouponType;
  value: number;
  minOrder: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  active: boolean;
  state: CouponState;
  createdAt: string;
}

export interface CouponListResponse extends PageMeta {
  coupons: Coupon[];
}

export interface AppliedCoupon {
  code: string;
  type: CouponType;
  value: number;
  discountAmount: number;
}