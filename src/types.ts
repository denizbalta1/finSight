export type RetailRow = {
  InvoiceNo: string;
  StockCode: string;
  Description: string;
  Quantity: number | string;
  InvoiceDate: string;
  UnitPrice: number | string;
  Country: string;
  CustomerID?: number | string;
};

export type CleanedRetailRow = RetailRow & {
  Quantity: number;
  UnitPrice: number;
  Revenue: number;
  IsCancellation: boolean;
};