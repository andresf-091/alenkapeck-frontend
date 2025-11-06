'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

import Menu from '../components/layout/Menu';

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
    }, 500);

    return () => clearTimeout(timeout);
  }, [step, displayedStep]);


  return (
    <div className={`flex flex-col w-screen h-screen transition-colors duration-500 ${step === 2 ? 'bg-accent text-background' : 'bg-background text-accents'}`}>
      <div className="flex flex-1 items-center justify-center" onClick={() => setStep((step + 1) === 3 ? step : step + 1)}>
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
          {displayedStep === 2 && (
            <h1 className={`font-bold ${styles['fancy-title']} md:text-6xl text-xl nonInteractive`}>
              home
            </h1>
          )}
        </div>
      </div>
      {displayedStep == 2 && (
        <div className="mt-auto mb-10 w-full">
          <Menu />
        </div>
      )}
    </div>
  );
}
