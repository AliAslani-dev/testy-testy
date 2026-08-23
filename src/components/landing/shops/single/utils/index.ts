export const getCategoryName = (id: number | null, categories: any[]) => 
  categories.find((c) => c.id === id)?.faName || '';

export const getGenderName = (id: number | null, genders: any[]) => 
  genders.find((g) => g.id === id)?.faName || '';

export const getCaratName = (id: string | null, carats: any[]) => 
  carats.find((g) => g.value === id)?.amount || '';