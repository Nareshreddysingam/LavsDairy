import React, { useState } from 'react';
import { X, MapPin, CreditCard, Smartphone, Building, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Address } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCartClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onCartClose }) => {
  const { cartItems, cartTotal, placeOrder } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState<'address' | 'payment' | 'confirmation'>('address');
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [newAddress, setNewAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<string>('cod');
  const [orderId, setOrderId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAddressSubmit = () => {
    if (!newAddress.street || !newAddress.city || !newAddress.state || !newAddress.pincode) {
      alert('Please fill all required address fields');
      return;
    }
    const address: Address = {
      id: 'addr-' + Date.now(),
      ...newAddress,
      isDefault: true
    };
    setSelectedAddress(address);
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) return;
    
    setLoading(true);
    try {
      const orderId = await placeOrder(selectedAddress, paymentMethod);
      setOrderId(orderId);
      setStep('confirmation');
    } catch (error) {
      alert('Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  const handleOrderComplete = () => {
    onClose();
    onCartClose();
    // Reset state
    setStep('address');
    setSelectedAddress(null);
    setNewAddress({ street: '', city: '', state: '', pincode: '', landmark: '' });
    setPaymentMethod('cod');
    setOrderId('');
  };

  const paymentOptions = [
    { id: 'cod', name: 'Cash on Delivery', icon: Truck, color: 'text-green-600' },
    { id: 'upi', name: 'UPI Payment', icon: Smartphone, color: 'text-blue-600' },
    { id: 'bank', name: 'Bank Transfer', icon: Building, color: 'text-purple-600' },
    { id: 'razorpay', name: 'Razorpay (Processing)', icon: CreditCard, color: 'text-orange-600', disabled: true },
    { id: 'stripe', name: 'Stripe (Processing)', icon: CreditCard, color: 'text-indigo-600', disabled: true }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {step === 'address' && 'Delivery Address'}
              {step === 'payment' && 'Payment Method'}
              {step === 'confirmation' && 'Order Confirmed!'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center mb-8">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
              step === 'address' ? 'bg-amber-500 text-white' : 'bg-green-500 text-white'
            }`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${step === 'address' ? 'bg-gray-200' : 'bg-green-500'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
              step === 'address' ? 'bg-gray-200 text-gray-500' : 
              step === 'payment' ? 'bg-amber-500 text-white' : 'bg-green-500 text-white'
            }`}>
              2
            </div>
            <div className={`flex-1 h-1 mx-2 ${step === 'confirmation' ? 'bg-green-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
              step === 'confirmation' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              3
            </div>
          </div>

          {/* Address Step */}
          {step === 'address' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Add Delivery Address
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      placeholder="Enter your street address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                    <input
                      type="text"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      placeholder="City"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                    <input
                      type="text"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      placeholder="State"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                    <input
                      type="text"
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      placeholder="Pincode"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Landmark</label>
                    <input
                      type="text"
                      value={newAddress.landmark}
                      onChange={(e) => setNewAddress({ ...newAddress, landmark: e.target.value })}
                      placeholder="Nearby landmark (optional)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Truck className="w-5 h-5 text-amber-600 mr-2" />
                  <span className="text-amber-800 font-medium">Express delivery in 8-15 minutes</span>
                </div>
              </div>

              <button
                onClick={handleAddressSubmit}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Select Payment Method
                </h3>
                <div className="space-y-3">
                  {paymentOptions.map((option) => {
                    const IconComponent = option.icon;
                    return (
                      <div
                        key={option.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          option.disabled 
                            ? 'border-gray-200 bg-gray-50 cursor-not-allowed' 
                            : paymentMethod === option.id
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-gray-200 hover:border-amber-300'
                        }`}
                        onClick={() => !option.disabled && setPaymentMethod(option.id)}
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            checked={paymentMethod === option.id && !option.disabled}
                            disabled={option.disabled}
                            className="text-amber-500 focus:ring-amber-500"
                          />
                          <IconComponent className={`w-5 h-5 ${option.disabled ? 'text-gray-400' : option.color}`} />
                          <span className={`font-medium ${option.disabled ? 'text-gray-400' : 'text-gray-900'}`}>
                            {option.name}
                          </span>
                          {option.disabled && (
                            <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                              Coming Soon
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Order Summary</h4>
                <div className="space-y-2">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x {item.quantity}</span>
                      <span>₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="border-t border-gray-300 pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep('address')}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          )}

          {/* Confirmation Step */}
          {step === 'confirmation' && (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h3>
                <p className="text-gray-600">Your order has been confirmed and will be delivered in 8-15 minutes.</p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="text-center">
                  <p className="text-sm text-green-700 mb-1">Order ID</p>
                  <p className="text-xl font-bold text-green-800">{orderId}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <h4 className="font-medium text-gray-900 mb-2">Delivery Address:</h4>
                <p className="text-sm text-gray-600">
                  {selectedAddress?.street}<br/>
                  {selectedAddress?.city}, {selectedAddress?.state} - {selectedAddress?.pincode}
                  {selectedAddress?.landmark && <><br/>Near: {selectedAddress.landmark}</>}
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center justify-center">
                  <Truck className="w-5 h-5 text-amber-600 mr-2" />
                  <span className="text-amber-800 font-medium">Estimated delivery: 8-15 minutes</span>
                </div>
              </div>

              <button
                onClick={handleOrderComplete}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};