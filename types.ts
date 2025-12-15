export type FlatValue = string | number | boolean | null;

export type FlatRow = Record<string, FlatValue>;

export interface ProcessedData {
  rows: FlatRow[];
  headers: string[];
  markdown: string;
}

export interface ProcessingError {
  message: string;
  details?: string;
}