export function startCountdown(seconds, messageElement, onComplete) {
  messageElement.textContent = `انتظر ${seconds} ثانية...`;

  const countdown = setInterval(() => {
    seconds--;
    messageElement.textContent = `انتظر ${seconds} ثانية...`;

    if (seconds === 0) {
      clearInterval(countdown);
      onComplete();
    }
  }, 1000);
}

