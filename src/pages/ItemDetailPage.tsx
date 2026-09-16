import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import CartBar from '@/components/CartBar';
import ItemDetailSheet from '@/components/ItemDetailSheet';
import { useQuery } from '@tanstack/react-query';
import { fetchItemById } from '@/lib/api';

const ItemDetailPage: React.FC = () => {
  const { branchSlug, itemId } = useParams();
  const { data: item } = useQuery(['item', branchSlug, itemId], () => fetchItemById(branchSlug || '', itemId || ''));

  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      <Header />
      {item && (
        <ItemDetailSheet isOpen={isOpen} onClose={() => setIsOpen(false)} item={item} />
      )}
      <CartBar />
    </>
  );
};

export default ItemDetailPage;
