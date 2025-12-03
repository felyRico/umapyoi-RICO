import { useState, useEffect } from 'react';
import { Card, Skeleton, List, Typography, Image } from 'antd';
import { useAppContext } from '../contexts/AppContext';

const { Title, Text } = Typography;

export default function Dashboard({ totalProducts, categories }) {
  const { theme } = useAppContext();
  const [randomProduct, setRandomProduct] = useState(null);
  const [loadingRandom, setLoadingRandom] = useState(true);

  useEffect(() => {
    const fetchRandomProduct = async () => {
      try {
        const res = await fetch('https://course.summitglobal.id/products');
        const products = await res.json();
        if (products.length > 0) {
          const randomIndex = Math.floor(Math.random() * products.length);
          setRandomProduct(products[randomIndex]);
        }
      } catch (error) {
        console.error('Failed to fetch random product');
      }
      setLoadingRandom(false);
    };
    fetchRandomProduct();
  }, []);

  return (
    <div style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <Title level={1}>Dashboard</Title>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <Card title="Total Products" style={{ background: theme === 'dark' ? '#333' : '#fff' }}>
          {totalProducts !== null ? (
            <Title level={2}>{totalProducts}</Title>
          ) : (
            <Skeleton active />
          )}
        </Card>
        <Card title="Categories" style={{ background: theme === 'dark' ? '#333' : '#fff' }}>
          {categories ? (
            <List
              dataSource={categories}
              renderItem={(item) => <List.Item>{item}</List.Item>}
            />
          ) : (
            <Skeleton active />
          )}
        </Card>
        <Card title="Random Product" style={{ background: theme === 'dark' ? '#333' : '#fff' }}>
          {loadingRandom ? (
            <Skeleton active />
          ) : randomProduct ? (
            <div>
              <Image src={randomProduct.image} width={100} height={100} style={{ objectFit: 'cover', marginBottom: 8 }} />
              <Title level={4}>{randomProduct.name}</Title>
              <Text>Price: Rp {randomProduct.price.toLocaleString()}</Text><br />
              <Text>Stock: {randomProduct.stock}</Text><br />
              <Text>Category: {randomProduct.category}</Text>
              {randomProduct.stock === 0 && (
                <div style={{ color: 'red', fontWeight: 'bold', marginTop: 8 }}>Out of Stock</div>
              )}
            </div>
          ) : (
            <Text>No products available</Text>
          )}
        </Card>
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const { default: localProducts } = await import('../data/products');
    const totalProducts = localProducts.length;
    const categories = [...new Set(localProducts.map(p => p.category))];
    return { props: { totalProducts, categories } };
  } catch (error) {
    return { props: { totalProducts: null, categories: null } };
  }
}
