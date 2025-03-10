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
}