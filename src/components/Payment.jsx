import React, { useEffect, useMemo, useState } from "react";
import "./Payment.css";
import { useStateValue } from "./StateContext";
import CheckoutProduct from "./CheckoutProduct";
import Button from "./Button";
import { Link, useNavigate } from "react-router-dom";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const formatCurrency = (amount) => {
     return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
     }).format(amount);
};

const Payment = () => {
     const navigate = useNavigate();
     const [{ basket, user }, dispatch] = useStateValue();
     const [shipping, setShipping] = useState({
          fullName: user?.displayName || "",
          address: "",
          city: "",
          state: "",
          postalCode: "",
          phone: "",
     });
     const [payment, setPayment] = useState({
          nameOnCard: user?.displayName || "",
          cardNumber: "",
          expiry: "",
          cvv: "",
     });
     const [error, setError] = useState("");
     const [isProcessing, setIsProcessing] = useState(false);
     const [isSuccess, setIsSuccess] = useState(false);
     const [orderId, setOrderId] = useState("");

     const subtotal = useMemo(
          () => basket.reduce((sum, item) => sum + (item.price || 0), 0),
          [basket]
     );

     useEffect(() => {
          if (!basket.length && !isSuccess) {
               navigate("/checkout", { replace: true });
          }
     }, [basket.length, isSuccess, navigate]);

     const handleShippingChange = (field) => (event) => {
          const value = event.target.value;
          setShipping((prev) => ({ ...prev, [field]: value }));
     };

     const handlePaymentChange = (field) => (event) => {
          const value = event.target.value;
          setPayment((prev) => ({ ...prev, [field]: value }));
     };

     const validateForm = () => {
          if (Object.values(shipping).some((value) => !value.trim())) {
               return "Please complete all shipping fields.";
          }

          if (Object.values(payment).some((value) => !value.trim())) {
               return "Please complete all payment details.";
          }

          const cleanedCard = payment.cardNumber.replace(/\s+/g, "");
          if (!/^\d{16}$/.test(cleanedCard)) {
               return "Card number must be 16 digits.";
          }

          if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) {
               return "Expiry must be in MM/YY format.";
          }

          if (!/^\d{3,4}$/.test(payment.cvv)) {
               return "CVV must be 3 or 4 digits.";
          }

          return "";
     };

     useEffect(() => {
          if (!user) {
               navigate("/login", { replace: true });
          }
     }, [user, navigate]);

     const handleSubmit = async (event) => {
          event.preventDefault();
          setError("");

          const validationError = validateForm();
          if (validationError) {
               setError(validationError);
               return;
          }

          const cleanedCard = payment.cardNumber.replace(/\s+/g, "");
          const shippingCost = subtotal > 0 ? 9.99 : 0;

          setIsProcessing(true);
          try {
               const docRef = await addDoc(collection(db, "orders"), {
                    userId: user?.uid ?? null,
                    userEmail: user?.email ?? null,
                    items: basket.map((item) => ({
                         id: item.id,
                         title: item.title,
                         price: item.price,
                         image: item.image,
                         rating: item.rating,
                    })),
                    shipping: {
                         fullName: shipping.fullName.trim(),
                         address: shipping.address.trim(),
                         city: shipping.city.trim(),
                         state: shipping.state.trim(),
                         postalCode: shipping.postalCode.trim(),
                         phone: shipping.phone.trim(),
                    },
                    payment: {
                         nameOnCard: payment.nameOnCard.trim(),
                         cardLast4: cleanedCard.slice(-4),
                    },
                    subtotal,
                    shippingCost,
                    total: subtotal + shippingCost,
                    status: "processing",
                    createdAt: serverTimestamp(),
               });

               setOrderId(docRef.id);
               setIsSuccess(true);
               dispatch({ type: "EMPTY_BASKET" });
          } catch (submitError) {
               console.error("payment submit error", submitError);
               setError("Unable to process your order right now. Please try again.");
          } finally {
               setIsProcessing(false);
          }
     };

     if (isSuccess) {
          return (
               <div className="payment payment--center">
                    <div className="payment__confirmation">
                         <h2>Payment successful</h2>
                         <p>
                              Thanks for shopping with tazzyo. We&apos;ve sent a confirmation to{" "}
                              <strong>{user?.email ?? "your email"}</strong>.
                         </p>
                         {orderId && (
                              <p className="payment__orderId">
                                   Order ID: <strong>{orderId}</strong>
                              </p>
                         )}
                         <div className="payment__confirmationActions">
                              <Button onClick={() => navigate("/")}>
                                   Continue shopping
                              </Button>
                              <Link to="/checkout" className="payment__link">
                                   Review basket
                              </Link>
                         </div>
                    </div>
               </div>
          );
     }

     return (
          <div className="payment">
               <div className="payment__container">
                    <h1 className="payment__heading">
                         Checkout (<Link to="/checkout">{basket.length} items</Link>)
                    </h1>

                    <form className="payment__form" onSubmit={handleSubmit}>
                         <section className="payment__section">
                              <div className="payment__title">
                                   <h3>Shipping address</h3>
                                   <p className="payment__subtitle">
                                        We&apos;ll send your order to this address.
                                   </p>
                              </div>
                              <div className="payment__details">
                                   <div className="payment__grid">
                                        <label>
                                             Full name
                                             <input
                                                  type="text"
                                                  value={shipping.fullName}
                                                  onChange={handleShippingChange("fullName")}
                                                  placeholder="John Doe"
                                             />
                                        </label>
                                        <label className="payment__gridItem--wide">
                                             Street address
                                             <input
                                                  type="text"
                                                  value={shipping.address}
                                                  onChange={handleShippingChange("address")}
                                                  placeholder="123 Main St"
                                             />
                                        </label>
                                        <label>
                                             City
                                             <input
                                                  type="text"
                                                  value={shipping.city}
                                                  onChange={handleShippingChange("city")}
                                                  placeholder="Seattle"
                                             />
                                        </label>
                                        <label>
                                             State / Province
                                             <input
                                                  type="text"
                                                  value={shipping.state}
                                                  onChange={handleShippingChange("state")}
                                                  placeholder="WA"
                                             />
                                        </label>
                                        <label>
                                             ZIP / Postal code
                                             <input
                                                  type="text"
                                                  value={shipping.postalCode}
                                                  onChange={handleShippingChange("postalCode")}
                                                  placeholder="98109"
                                             />
                                        </label>
                                        <label>
                                             Phone number
                                             <input
                                                  type="tel"
                                                  value={shipping.phone}
                                                  onChange={handleShippingChange("phone")}
                                                  placeholder="+1 555 0100"
                                             />
                                        </label>
                                   </div>
                              </div>
                         </section>

                         <section className="payment__section">
                              <div className="payment__title">
                                   <h3>Review items</h3>
                                   <p className="payment__subtitle">
                                        Confirm what&apos;s heading to your doorstep.
                                   </p>
                              </div>
                              <div className="payment__items">
                                   {basket.map((item) => (
                                        <CheckoutProduct
                                             key={`payment-${item.id}`}
                                             id={item.id}
                                             title={item.title}
                                             price={item.price}
                                             rating={item.rating}
                                             image={item.image}
                                             hideActions
                                        />
                                   ))}
                              </div>
                         </section>

                         <section className="payment__section">
                              <div className="payment__title">
                                   <h3>Payment method</h3>
                                   <p className="payment__subtitle">
                                        We accept all major credit and debit cards.
                                   </p>
                              </div>
                              <div className="payment__details">
                                   <div className="payment__grid">
                                        <label className="payment__gridItem--wide">
                                             Name on card
                                             <input
                                                  type="text"
                                                  value={payment.nameOnCard}
                                                  onChange={handlePaymentChange("nameOnCard")}
                                                  placeholder="John Doe"
                                             />
                                        </label>
                                        <label className="payment__gridItem--wide">
                                             Card number
                                             <input
                                                  type="text"
                                                  inputMode="numeric"
                                                  value={payment.cardNumber}
                                                  onChange={handlePaymentChange("cardNumber")}
                                                  placeholder="1234 5678 9012 3456"
                                             />
                                        </label>
                                        <label>
                                             Expiry (MM/YY)
                                             <input
                                                  type="text"
                                                  inputMode="numeric"
                                                  value={payment.expiry}
                                                  onChange={handlePaymentChange("expiry")}
                                                  placeholder="04/28"
                                             />
                                        </label>
                                        <label>
                                             CVV
                                             <input
                                                  type="password"
                                                  inputMode="numeric"
                                                  value={payment.cvv}
                                                  onChange={handlePaymentChange("cvv")}
                                                  placeholder="123"
                                             />
                                        </label>
                                   </div>
                                   <div className="payment__summary">
                                        <div className="payment__summaryRow">
                                             <span>Subtotal</span>
                                             <span>{formatCurrency(subtotal)}</span>
                                        </div>
                                        <div className="payment__summaryRow">
                                             <span>Shipping</span>
                                             <span>{formatCurrency(subtotal > 0 ? 9.99 : 0)}</span>
                                        </div>
                                        <div className="payment__summaryDivider" />
                                        <div className="payment__summaryRow payment__summaryRow--total">
                                             <span>Order total</span>
                                             <span>
                                                  {formatCurrency(subtotal + (subtotal > 0 ? 9.99 : 0))}
                                             </span>
                                        </div>
                                   </div>
                              </div>
                         </section>

                         {error && <p className="payment__error">{error}</p>}

                         <div className="payment__actions">
                              <Button
                                   type="submit"
                                   className="payment__submit"
                                   disabled={isProcessing}
                              >
                                   {isProcessing ? "Processing..." : "Place your order"}
                              </Button>
                              <p className="payment__policy">
                                   By placing your order, you agree to tazzyo&apos;s{" "}
                                   <Link to="/terms" className="payment__link">
                                        Terms of Use
                                   </Link>{" "}
                                   and{" "}
                                   <Link to="/privacy" className="payment__link">
                                        Privacy Notice
                                   </Link>
                                   .
                              </p>
                         </div>
                    </form>
               </div>
          </div>
     );
};

export default Payment;

