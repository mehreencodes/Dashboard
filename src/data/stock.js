// s(id, name, category, unit, qty, min, max, step, branch)
const s = (id, name, category, unit, qty, min, max, step, branch) => ({
  id, name, category, unit, qty, min, max, step, branch,
})

export const CATEGORIES = ['Ingredients', 'Dairy', 'Packaging', 'Beverages']

export const seedStock = () => [
  // Branch 1
  s('s1', 'Flour', 'Ingredients', 'kg', 48, 20, 80, 10, 'Branch 1'),
  s('s2', 'Butter', 'Dairy', 'kg', 6, 8, 30, 5, 'Branch 1'),
  s('s3', 'Cake Boxes (2 lb)', 'Packaging', 'pcs', 120, 50, 200, 50, 'Branch 1'),
  s('s4', 'Coffee Beans', 'Beverages', 'kg', 9, 4, 15, 5, 'Branch 1'),

  // Branch 2
  s('s5', 'Fresh Cream', 'Dairy', 'L', 3, 10, 40, 10, 'Branch 2'),
  s('s6', 'Sugar', 'Ingredients', 'kg', 35, 15, 60, 10, 'Branch 2'),
  s('s7', 'Cupcake Liners', 'Packaging', 'packs', 0, 10, 50, 10, 'Branch 2'),
  s('s8', 'Milk', 'Dairy', 'L', 42, 20, 80, 20, 'Branch 2'),

  // Branch 3
  s('s9', 'Cocoa Powder', 'Ingredients', 'kg', 5, 6, 20, 5, 'Branch 3'),
  s('s10', 'Eggs', 'Ingredients', 'trays', 14, 8, 30, 10, 'Branch 3'),
  s('s11', 'Fresh Cream', 'Dairy', 'L', 18, 10, 40, 10, 'Branch 3'),
  s('s12', 'Pizza Boxes', 'Packaging', 'pcs', 22, 40, 150, 50, 'Branch 3'),

  // Branch 4
  s('s13', 'Chicken', 'Ingredients', 'kg', 26, 15, 50, 10, 'Branch 4'),
  s('s14', 'Mozzarella Cheese', 'Dairy', 'kg', 11, 6, 25, 5, 'Branch 4'),
  s('s15', 'Flour', 'Ingredients', 'kg', 60, 20, 80, 10, 'Branch 4'),
  s('s16', 'Paper Cups', 'Packaging', 'pcs', 180, 100, 500, 100, 'Branch 4'),
]