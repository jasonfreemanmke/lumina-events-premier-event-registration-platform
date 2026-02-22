/**
 * Simulates a payment processing delay.
 * Returns true if successful, throws error if failed (randomly, or based on input).
 */
export async function processMockPayment(amount: number): Promise<boolean> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 95% success rate
      if (Math.random() > 0.05) {
        resolve(true);
      } else {
        reject(new Error("Payment declined by bank"));
      }
    }, 2000);
  });
}