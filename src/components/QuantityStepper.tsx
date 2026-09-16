import React from 'react';

interface QuantityStepperProps {
  quantity: number;
  setQuantity: (val: number) => void;
}

const QuantityStepper: React.FC<QuantityStepperProps> = ({ quantity, setQuantity }) => {
  const decrement = () => setQuantity(prev => Math.max(1, prev - 1));
  const increment = () => setQuantity(prev => prev + 1);

  return (
    <div className="flex items-center space-x-2">
      <button
        type="button"
        onClick={decrement}
        className="p-2 rounded-md bg-surfaceBorder text-primary focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Decrease quantity"
      >-</button>
      <input
        type="number"
        min={1}
        value={quantity}
        readOnly
        className="w-12 text-center border border-surfaceBorder rounded-md"
        aria-label="Quantity"
      />
      <button
        type="button"
        onClick={increment}
        className="p-2 rounded-md bg-surfaceBorder text-primary focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Increase quantity"
      >+</button>
    </div>
  );
};

export default QuantityStepper;
