import { useState } from 'react';

const submitForm = async (type, payload) => {
  const response = await fetch('/api/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      type,
      payload,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Failed to submit form');
  }

  return data;
};

export const useOrders = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createOrder = async (orderData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await submitForm('order', orderData);
      setLoading(false);
      return { success: true, record: result.record || null };
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to create order');
      return { success: false, error: err.message };
    }
  };

  const createConsultation = async (consultationData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await submitForm('consultation', consultationData);
      setLoading(false);
      return { success: true, record: result.record || null };
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to submit consultation request');
      return { success: false, error: err.message };
    }
  };

  const createInquiry = async (inquiryData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await submitForm('inquiry', inquiryData);
      setLoading(false);
      return { success: true, record: result.record || null };
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to submit inquiry');
      return { success: false, error: err.message };
    }
  };

  return {
    createOrder,
    createConsultation,
    createInquiry,
    loading,
    error,
  };
};
