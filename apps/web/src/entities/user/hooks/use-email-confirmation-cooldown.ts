import { EMAIL_CONFIRMATION_RESEND_COOLDOWN_MS } from '../model/user-rules.const';
import { useEffect, useState } from 'react';

const RESEND_AVAILABLE_AT_KEY = 'virtually:email-confirmation-resend-available-at';

const getStoredAvailableAt = (): number | null => {
  const value = sessionStorage.getItem(RESEND_AVAILABLE_AT_KEY);

  if (value === null) {
    return null;
  }

  const timestamp = Number(value);

  return Number.isFinite(timestamp) ? timestamp : null;
};

const getRemainingSeconds = (availableAt: number | null): number => {
  if (availableAt === null) {
    return 0;
  }

  return Math.max(0, Math.ceil((availableAt - Date.now()) / 1000));
};

export const useEmailConfirmationCooldown = () => {
  const [availableAt, setAvailableAt] = useState<number | null>(getStoredAvailableAt);
  const [remainingSeconds, setRemainingSeconds] = useState(() => getRemainingSeconds(availableAt));

  useEffect(() => {
    setRemainingSeconds(getRemainingSeconds(availableAt));

    if (availableAt === null) {
      return;
    }

    const intervalId = setInterval(() => {
      const nextRemainingSeconds = getRemainingSeconds(availableAt);

      setRemainingSeconds(nextRemainingSeconds);

      if (nextRemainingSeconds === 0) {
        clearInterval(intervalId);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [availableAt]);

  const startCooldown = (): void => {
    const nextAvailableAt = Date.now() + EMAIL_CONFIRMATION_RESEND_COOLDOWN_MS;

    sessionStorage.setItem(RESEND_AVAILABLE_AT_KEY, String(nextAvailableAt));
    setAvailableAt(nextAvailableAt);
  };

  return {
    remainingSeconds,
    isCooldownActive: remainingSeconds > 0,
    startCooldown,
  };
};
