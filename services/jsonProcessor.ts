import { FlatRow, ProcessedData } from '../types';

/**
 * Recursively flattens a nested object.
 */
const flattenObject = (obj: any, prefix = '', res: FlatRow = {}): FlatRow => {
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;

    const val = obj[key];
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof val === 'object' && val !== null) {
      // Preserve empty arrays and objects as empty strings to indicate existence but emptiness
      if (Array.isArray(val) && val.length === 0) {
        res[newKey] = "";
      } else if (Object.keys(val).length === 0) {
        res[newKey] = "";
      } else {
        flattenObject(val, newKey, res);
      }
    } else {
      res[newKey] = val as string | number | boolean | null;
    }
  }
  return res;
};

/**
 * Heuristically finds the most relevant array of data within a JSON object.
 */
const findMainArray = (data: any): any[] | null => {
  if (Array.isArray(data)) return data;
  
  if (typeof data === 'object' && data !== null) {
    // Common API response keys
    const keys = ['results', 'data', 'items', 'list', 'records', 'products', 'posts', 'users', 'nodes'];
    for (const key of keys) {
      if (Array.isArray(data[key])) {
        return data[key];
      }
    }
    
    // Fallback: find the array with the most items
    let maxLen = 0;
    let bestArray: any[] | null = null;
    
    Object.values(data).forEach((val: any) => {
      if (Array.isArray(val) && val.length > maxLen) {
        maxLen = val.length;
        bestArray = val;
      }
    });
    
    if (bestArray) return bestArray;
  }
  return null;
};

/**
 * Generates a Markdown table string from flattened rows and headers.
 */
const generateMarkdownTable = (rows: FlatRow[], headers: string[]): string => {
  // 1. Header Row
  let md = "| " + headers.join(" | ") + " |\n";
  
  // 2. Separator Row
  md += "| " + headers.map(() => "---").join(" | ") + " |\n";
  
  // 3. Data Rows
  rows.forEach(row => {
    const line = headers.map(col => {
      const cell = row[col];
      if (cell === undefined || cell === null) return "";
      
      let cellStr = String(cell);
      // Sanitize for Markdown table compatibility
      cellStr = cellStr.replace(/(\r\n|\n|\r)/gm, "<br>"); // Convert newlines
      cellStr = cellStr.replace(/\|/g, "\\|"); // Escape pipes
      return cellStr;
    }).join(" | ");
    md += "| " + line + " |\n";
  });
  
  return md;
};

/**
 * Main orchestration function.
 */
export const processJsonData = (json: any): ProcessedData => {
  const mainArray = findMainArray(json);

  if (!mainArray || mainArray.length === 0) {
    throw new Error("Could not find a valid data array (e.g., 'results', 'data', 'items') in the JSON file.");
  }

  // Flatten all items
  const flatRows = mainArray.map(item => flattenObject(item));

  // Collect all unique keys
  const allKeys = new Set<string>();
  flatRows.forEach(row => {
    Object.keys(row).forEach(key => allKeys.add(key));
  });

  // Sort headers alphabetically for consistency
  const sortedHeaders = Array.from(allKeys).sort();

  // Generate Markdown
  const markdown = generateMarkdownTable(flatRows, sortedHeaders);

  return {
    rows: flatRows,
    headers: sortedHeaders,
    markdown
  };
};