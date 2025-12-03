import { useState, useEffect } from 'react';
import { Button, Skeleton, Image, Card } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useAppContext } from '../../contexts/AppContext';

export default function ProductDetail({ product }) {
  const { theme } = useAppContext();
  const [loading, setLoading] = useState(!product);

  useEffect(() => {
    if (!product) {
      setLoading(true);
      // Client-side fetch if SSR failed
      const fetchProduct = async () => {
        try {
          const res = await fetch(`https://course.summitglobal.id/products?id=${window.location.pathname.split('/').pop()}`);
          const data = await res.json();
          if (data.length > 0) {
            setProduct(data[0]);
          }
        } catch (error) {
          console.error('Failed to fetch product');
        }
        setLoading(false);
      };
      fetchProduct();
    } else {
      setLoading(false);
    }
  }, [product]);

  if (loading) {
    return (
      <div style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
        <Skeleton active />
      </div>
    );
  }

  if (!displayProduct) {
    return (
      <div style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
        <h1>Product not found</h1>
        <Link href="/products">
          <Button icon={<ArrowLeftOutlined />}>Back to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <Link href="/products">
        <Button icon={<ArrowLeftOutlined />} style={{ marginBottom: 16 }}>Back to Products</Button>
      </Link>
      <Card
        style={{
          maxWidth: 600,
          margin: '0 auto',
          background: theme === 'dark' ? '#333' : '#fff',
          color: theme === 'dark' ? '#fff' : '#000'
        }}
      >
        <Image src={displayProduct.image} alt={displayProduct.name} width="100%" height={300} style={{ objectFit: 'cover', marginBottom: 16 }} />
        <h1>{displayProduct.name}</h1>
        <p><strong>Description:</strong> {displayProduct.description}</p>
        <p><strong>Price:</strong> Rp {displayProduct.price.toLocaleString()}</p>
        <p><strong>Stock:</strong> {displayProduct.stock}</p>
        <p><strong>Category:</strong> {displayProduct.category}</p>
      </Card>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const { default: localProducts } = await import('../../data/products');
    const product = localProducts.find(p => p.id == params.id) || null;
    return { props: { product } };
  } catch (error) {
    return { props: { product: null } };
  }
}
