import { useMemo, useState } from "react";

/**
 * Custom hook for client-side search/filtering of data arrays.
 * Filters items by checking if any of the specified fields contain the search term.
 *
 * @param data - The array of items to filter
 * @param searchFields - Array of field names (keys) to search within each item
 * @returns { searchTerm, setSearchTerm, filteredData }
 */
export function useSearch<T extends Record<string, any>>(
  data: T[] | undefined,
  searchFields: (keyof T)[]
) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    if (!data) return [];
    if (!searchTerm.trim()) return data;

    const lowerSearch = searchTerm.toLowerCase().trim();

    return data.filter((item) =>
      searchFields.some((field) => {
        const value = item[field];
        if (value == null) return false;
        return String(value).toLowerCase().includes(lowerSearch);
      })
    );
  }, [data, searchTerm, searchFields]);

  return { searchTerm, setSearchTerm, filteredData };
}
