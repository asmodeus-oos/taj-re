import React, { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import QuantityStepper from '@/components/QuantityStepper';
import { useCart } from '@/hooks/useCart';

interface ItemDetailSheetProps {
  isOpen: boolean;
  onClose: () => void;
  item: any; // you can replace with proper type from data
}

const ItemDetailSheet: React.FC<ItemDetailSheetProps> = ({ isOpen, onClose, item }) => {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const name = i18n.language === 'ar' ? item.name_ar : item.name_en;
  const description = i18n.language === 'ar' ? item.description_ar : item.description_en;

  const handleAdd = () => {
    addToCart({ ...item, quantity });
    onClose();
  };

  return (
    <Transition appear show={isOpen} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={React.Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="glass w-full max-w-md transform overflow-hidden rounded-2xl p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-primary">
                  {name}
                </Dialog.Title>
                <div className="mt-2">
                  <img src={item.image} alt={name} className="w-full h-48 object-cover rounded-md mb-4" loading="lazy" />
                  <p className="text-sm text-muted mb-4">{description}</p>
                  <p className="text-primary font-bold mb-4">{item.price.toFixed(2)} EGP</p>
                  <QuantityStepper quantity={quantity} setQuantity={setQuantity} />
                </div>

                <div className="mt-4 flex justify-end space-x-2">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-gray-200 px-4 py-2 text-sm font-medium text-primary hover:bg-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={onClose}
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={handleAdd}
                  >
                    {t('addToCart')}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ItemDetailSheet;
