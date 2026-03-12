export const stonesData = [
  {
    id: 1,
    slug: "marble-demo",
    name: "Marble",
    category: "Dolomite",
    color: "Black",
    application: "Exterior",
    image: "https://images.unsplash.com/photo-1598331668826-20cecb598211?q=80&w=800&auto=format&fit=crop",
    description: "Demo",
  },
  {
    id: 2,
    slug: "onyx-demo",
    name: "onyx",
    category: "Marble",
    color: "White",
    application: "Interior",
    image: "https://images.unsplash.com/photo-1615529143586-7b8ecdf11102?q=80&w=800&auto=format&fit=crop",
    description: "Demo",
  },
  {
    id: 3,
    slug: "classic-white-marble",
    name: "Classic White",
    category: "Marble",
    color: "White",
    application: "Interior",
    image: "https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=800&auto=format&fit=crop",
    description: "Demo",
  },
  {
    id: 4,
    slug: "ruby-dolomite",
    name: "Ruby Red",
    category: "Dolomite",
    color: "Red",
    application: "Exterior",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    description: "Demo",
  },
  {
    id: 5,
    slug: "obsidian-black",
    name: "Obsidian Black",
    category: "Marble",
    color: "Black",
    application: "Interior",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=800&auto=format&fit=crop",
    description: "Demo",
  }
];

// We can also export the filter options dynamically so the sidebar is easy to build
export const filterCategories = ["All", "Dolomite", "Marble"];
export const filterColors = ["All", "Black", "Red", "White"];
export const filterApplications = ["All", "Exterior", "Interior"];