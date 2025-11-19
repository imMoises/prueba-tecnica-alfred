export const ITEMS_PER_PAGE = 10;

export const calculateTotalPages = (totalItems: number, itemsPerPage: number = ITEMS_PER_PAGE): number => {
  return Math.max(1, Math.ceil(totalItems / itemsPerPage));
};

export const getPaginatedItems = <T>(
  items: T[],
  page: number,
  itemsPerPage: number = ITEMS_PER_PAGE
): T[] => {
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return items.slice(start, end);
};

export const validatePage = (page: number, totalPages: number): number => {
  if (page < 1) return 1;
  if (page > totalPages) return totalPages;
  return page;
};