import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Button, Skeleton, Card } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import axios from 'axios';

export default function ProductDetail({ product }) {
  const router = useRouter();
  const [loading, setLoading] = useState(!product);
  const [currentProduct, setCurrentProduct] = useState(product);

  useEffect(() => {
    if (!product && !router.isFallback) {
      fetchProduct();
    }
  }, [product, router.isFallback]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/products?id=${router.query.id}`);
      setCurrentProduct(response.data);
    } catch (error) {
      console.error('Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  if (router.isFallback || loading) {
    return (
      <div style={{ padding: 24 }}>
        <Skeleton active />
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Product not found</h1>
        <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/products')}>
          Back to Products
        </Button>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, background: 'transparent' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/products')} style={{ marginBottom: 16 }}>
        Back to Products
      </Button>
      <Card>
        <div style={{ display: 'flex', gap: 24 }}>
          <img src={currentProduct.image} alt={currentProduct.name} style={{ width: 300, height: 300, objectFit: 'cover' }} />
          <div>
            <h1>{currentProduct.name}</h1>
            <p><strong>Description:</strong> {currentProduct.description}</p>
            <p><strong>Price:</strong> ${currentProduct.price}</p>
            <p><strong>Stock:</strong> <span style={{ color: currentProduct.stock === 0 ? 'red' : 'green' }}>{currentProduct.stock}</span></p>
            <p><strong>Category:</strong> {currentProduct.category}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const response = await axios.get(`https://course.summitglobal.id/products?id=${params.id}`);
    return {
      props: {
        product: response.data,
      },
    };
  } catch (error) {
    return {
      props: {
        product: null,
      },
    };
  }
}
