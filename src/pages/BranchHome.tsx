import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import CategoryChip from '@/components/CategoryChip';
import ItemCard from '@/components/ItemCard';
import ItemDetailSheet from '@/components/ItemDetailSheet';
import { fetchCategories, fetchItems } from '@/lib/api';

const BranchHome: React.FC = () => {
  const { branchSlug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const { data: categories } = useQuery(['categories', branchSlug], () => fetchCategories(branchSlug || ''));
  const { data: items } = useQuery(['items', branchSlug, selectedCategory], () => fetchItems(branchSlug || '', selectedCategory));

  // default select first category when loaded
  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  const openItem = (item: any) => {
    setSelectedItem(item);
    setIsSheetOpen(true);
  };

  const closeSheet = () => {
    setIsSheetOpen(false);
    setSelectedItem(null);
  };

  return (
    <>
      <Header />
      <main className="pt-20 pb-24 max-w-6xl mx-auto px-4">
        <section className="mb-4">
          <h2 className="text-primary font-bold mb-2">Most Ordered Today</h2>
          {/* TODO: implement best‑sellers carousel */}
        </section>
        <section className="mb-4">
          <h2 className="text-primary font-bold mb-2">Categories</h2>
          <div className="flex overflow-x-auto pb-2 -mx-2">
            {categories?.map(cat => (
              <CategoryChip
                key={cat.id}
                id={cat.id}
                name={cat.name}
                selected={cat.id === selectedCategory}
                onSelect={setSelectedCategory}
              />
            ))}
          </div>
        </section>
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items?.map(item => (
              <ItemCard key={item.id} {...item} onClick={() => openItem(item)} />
            ))}
          </div>
        </section>
      </main>
      <CartBar />
      {selectedItem && (
        <ItemDetailSheet
          isOpen={isSheetOpen}
          onClose={closeSheet}
          item={selectedItem}
        />
      )}
    </>
  );
};

export default BranchHome;
