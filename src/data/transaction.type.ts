export interface TransactionDto {
  tid: number;
  buyerUid: number;
  datetime: string;
  status: string;
  total: number;
  items: TransactionProductDto[];
}

export interface TransactionProductDto {
  tpid: number;
  product: ProductDetailDto;
  quantity: number;
  subtotal: number;
}

export interface ProductDetailDto {
  pid: number;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  stock: number;
}

