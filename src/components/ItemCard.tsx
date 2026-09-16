import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface ItemCardProps {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price: number;
  image: string;
  badge?: string;
  unavailable?: boolean;
  onClick?: () => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04 }
  })
};

const ItemCard: React.FC<ItemCardProps> = (props) => {
  const { t, i18n } = useTranslation();
  const name = i18n.language === 'ar' ? props.name_ar : props.name_en;
  const description = i18n.language === 'ar' ? props.description_ar : props.description_en;
  const badge = props.badge;

  return (
    <motion.div
      className={`glass p-4 flex flex-col h-full ${props.unavailable ? 'opacity-50 cursor-not-allowed' : ''}`}
      custom={0}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <Link to={`${props.id}`} className="flex-1 flex flex-col" aria-label={name} onClick={props.onClick}>
        <img
          src={props.image}
          alt={name}
          className="w-full aspect-[4/3] object-cover rounded-md mb-2"
          loading="lazy"
        />
        <h3 className="text-primary font-medium mb-1" title={name}>{name}</h3>
        <p className="text-muted text-sm line-clamp-2" title={description}>{description}</p>
        <p className="mt-2 font-bold text-primary">{props.price.toFixed(2)} EGP</p>
        {badge && (
          <span className="mt-1 inline-block bg-primary text-white text-xs px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </Link>
    </motion.div>
  );
};

export default ItemCard;
