import { useState, useEffect } from 'react';
import { Card, Row, Col, Skeleton, Button } from 'antd';
import { BulbOutlined, BulbFilled } from '@ant-design/icons';
import axios from 'axios';
import { useAppContext } from '../contexts/AppContext';

export default function Dashboard({ totalProducts, categories }) {
  const { theme, setTheme } = useAppContext();
  const [randomProduct, setRandomProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRandomProduct();
  }, []);

  const fetchRandomProduct = async () => {
    try {
      const response = await axios.get('/api/products');
      const products = response.data;
      if (products.length > 0) {
        const random = products[Math.floor(Math.random() * products.length)];
        setRandomProduct(random);
      }
    } catch (error) {
      console.error('Failed to fetch random product');
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div style={{ padding: 24, backgroundColor: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>Dashboard</h1>
        <Button onClick={toggleTheme} icon={theme === 'light' ? <BulbOutlined /> : <BulbFilled />}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </Button>
      </div>
      <Row gutter={16}>
        <Col span={8}>
          <Card title="Total Products">
            <h2>{totalProducts}</h2>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Categories">
            <ul>
              {categories.map(cat => <li key={cat}>{cat}</li>)}
            </ul>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Random Product">
            {loading ? (
              <Skeleton active />
            ) : randomProduct ? (
              <div>
                <img src={randomProduct.image} alt={randomProduct.name} style={{ width: 100, height: 100, objectFit: 'cover', marginBottom: 8 }} />
                <h3>{randomProduct.name}</h3>
                <p>Price: ${randomProduct.price}</p>
                <p style={{ color: randomProduct.stock === 0 ? 'red' : 'green' }}>Stock: {randomProduct.stock}</p>
              </div>
            ) : (
              <p>No products available</p>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}

import { products } from '../data/products';

export async function getStaticProps() {
  const totalProducts = products.length;
  const categories = [...new Set(products.map(p => p.category))];
  return {
    props: {
      totalProducts,
      categories,
    },
    revalidate: 60, // Revalidate every 60 seconds for ISR
  };
}
