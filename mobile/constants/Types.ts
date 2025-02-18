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
