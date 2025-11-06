'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [step, setStep] = useState<number>(0);
  const [displayedStep, setDisplayedStep] = useState(step);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (step === displayedStep) {
      return;
    }

    setIsFadingOut(true);

    const timeout = setTimeout(() => {
      setDisplayedStep(step);
      setIsFadingOut(false);
    }, 200);

    return () => clearTimeout(timeout);
  }, [step, displayedStep]);

  
  return (
    <div className={"flex min-h-screen items-center justify-center"} onClick={() => setStep(step + 1)}>
      <div className={`${styles.fade} ${isFadingOut ? styles.fadeOut : styles.fadeIn}`}>
        {displayedStep === 0 && (
          <h1 className={`font-bold ${styles['fancy-title']} md:text-6xl text-xl nonInteractive`}>
            alenka
          </h1>
        )}
        {displayedStep === 1 && (
          <h1 className={`font-bold ${styles['fancy-title']} md:text-8xl text-3xl nonInteractive`}>
            peck
          </h1>
        )}
      </div>
    </div>
  );
}
