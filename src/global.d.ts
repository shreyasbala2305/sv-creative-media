// global.d.ts or window.d.ts

// Define the structure of an item pushed to the dataLayer (optional but recommended)
interface DataLayerItem {
  event?: string;
  [key: string]: any; // Allows for any other properties
}

// Extend the Window interface to include dataLayer
declare global {
  interface Window {
    dataLayer: DataLayerItem[];
  }
}

// Ensures the file is treated as a module, necessary for declare global to work in all contexts
export {};
