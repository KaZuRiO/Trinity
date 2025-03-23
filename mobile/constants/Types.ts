export type ProductType = {
  id: number;
  name: string;
  price: number;
  nutritionalInfo: string;
  quantityInStock: number;
  category: CategoryType;
  brand: BrandType;
  barcode: string;
  picture: string;
};

export type UserType = {
  id: number;
  adress: string;
  city: string;
  country: string;
  zipcode: number;
  firstName: string;
  lastName: string;
  isActive: boolean;
  email: string;
  password: string;
  phoneNumber: number;
  role: RoleType;
  orders: OrderType;
};

export type RoleType = {
  id: number;
  libelle: string;
};

export type OrderType = {
  id: number;
  product_list_id: number;
  user_id: number;
  valid: boolean;
  invoices: InvoiceType[];
  createdAt: string;
};

export type InvoiceType = {
  id: number;
  productId: number;
  quantity: number;
  orderId: number;
};

export type CategoryType = {
  id: number;
  libelle: string;
  products: ProductType[];
};

export type BrandType = {
  id: number;
  libelle: string;
  products: ProductType[];
};

export type CardData = {
  purchase_units: {
    amount: {
      currency_code: string;
      value: string;
    };
    items: {
      name: string;
      unit_amount: {
        currency_code: string;
        value: string;
      };
      quantity: number;
    }[];
  }[];
};

export type CreateOrderResponse = {
  id: string;
  status: string;
  links: {
    href: string;
    rel: string;
    method: string;
  }[];
};

export type ProductOrderType = {
  product: ProductType;
  quantity: number;
  order: OrderType;
  id: number;
};
