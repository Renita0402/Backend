
import { useState, useEffect } from "react";

const Timers = () => {

  const [count, setCount] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCount((previous) => previous + 1);

    }, 1000);

    return () => {
      clearInterval(timer);
    };

  }, []);

  return (
    <>
      <h2>Count: {count}</h2>
    </>
  );
};

export default Timers;
