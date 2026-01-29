import { useState } from "react";
import Address from "./Address";
import Payment from "./Payment";
import Review from "./Review";
import "./checkout.css";

export default function Checkout() {
  const [step, setStep] = useState(1);

  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <h2 className="checkout-title">Checkout</h2>

        {/* Step Indicator */}
        <div className="stepper">
          <div className={step >= 1 ? "step active" : "step"}>Address</div>
          <div className={step >= 2 ? "step active" : "step"}>Payment</div>
          <div className={step >= 3 ? "step active" : "step"}>Confirm</div>
        </div>

        {step === 1 && <Address next={() => setStep(2)} />}
        {step === 2 && (
          <Payment next={() => setStep(3)} back={() => setStep(1)} />
        )}
        {step === 3 && <Review back={() => setStep(2)} />}
      </div>
    </div>
  );
}

