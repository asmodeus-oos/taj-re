import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

interface CategoryChipProps {
  id: string;
  name: string;
  selected: boolean;
  onSelect: (id: string) => void;
}

const chipVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04 }
  })
};

const CategoryChip: React.FC<CategoryChipProps> = ({ id, name, selected, onSelect }) => {
  const { t } = useTranslation();
  return (
    <motion.button
      className={`glass mx-1 px-3 py-1 rounded-full text-sm font-medium ${selected ? 'bg-primary text-white' : 'bg-surfaceBorder'}`}
      onClick={() => onSelect(id)}
      custom={0}
      initial="hidden"
      animate="visible"
      variants={chipVariants}
    >
      {name}
    </motion.button>
  );
};

export default CategoryChip;
