import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import ItemCard from '@/components/ItemCard';
import { useQuery } from '@tanstack/react-query';
import { fetchItems } from '@/lib/api';

const CategoryPage: React.FC = () => {
  const { branchSlug, categoryId } = useParams();
  const { data: items } = useQuery(['items', branchSlug, categoryId], () => fetchItems(branchSlug || '', categoryId || ''));

  return (
    <>
      <Header />
      <main className="pt-20 pb-24 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items?.map(item => (
            <ItemCard key={item.id} {...item} />
          ))}
        </div>
      </main>
      <CartBar />
    </>
  );
};

export default CategoryPage;
