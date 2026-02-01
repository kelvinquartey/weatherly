import { useState, useEffect } from 'react';

const AnimatedValue = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    setIsFading(true); 
    const timeout = setTimeout(() => {
      setDisplayValue(value);
      setIsFading(false); 
    }, 250); 

    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <span className={`animated-value ${isFading ? 'fade-out' : 'fade-in'}`}>
      {displayValue}
    </span>
  );
};

export default AnimatedValue;