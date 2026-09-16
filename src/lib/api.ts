export const fetchCategories = async (branchSlug: string) => {
  // Mocked data – replace with real API or Supabase later
  const response = await import(`../data/categories`);
  return response.default.filter((c: any) => c.branchSlug === branchSlug);
};

export const fetchItems = async (branchSlug: string, categoryId: string) => {
  const response = await import(`../data/items`);
  return response.default.filter((i: any) => i.branchSlug === branchSlug && i.categoryId === categoryId);
};

export const fetchItemById = async (branchSlug: string, itemId: string) => {
  const response = await import(`../data/items`);
  return response.default.find((i: any) => i.branchSlug === branchSlug && i.id === itemId);
};
