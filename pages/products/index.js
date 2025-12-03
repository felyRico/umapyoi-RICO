import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Select, Skeleton, Image, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useAppContext } from '../../contexts/AppContext';
import localProductsData from '../../data/products';

const { TextArea } = Input;
const { Option } = Select;

export default function Products({ initialProducts }) {
  const { theme, selectedCategory, setSelectedCategory } = useAppContext();
  const [products, setProducts] = useState(Array.isArray(initialProducts) ? initialProducts : []);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  const categories = Array.isArray(products) ? [...new Set(products.map(p => p.category))] : [];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter ? product.category === categoryFilter : true;
    const matchesSelected = selectedCategory ? product.category === selectedCategory : true;
    return matchesSearch && matchesCategory && matchesSelected;
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      setProducts([...localProductsData]);
    } catch (error) {
      message.error('Failed to fetch products');
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async (values) => {
    try {
      const newProduct = { ...values, id: Date.now(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
      localProductsData.push(newProduct);
      message.success('Product added successfully');
      setIsModalVisible(false);
      form.resetFields();
      fetchProducts();
    } catch (error) {
      message.error('Error adding product');
    }
  };

  const handleEdit = async (values) => {
    try {
      const idx = localProductsData.findIndex(p => p.id === editingProduct.id);
      if (idx !== -1) {
        localProductsData[idx] = { ...localProductsData[idx], ...values, updated_at: new Date().toISOString() };
        message.success('Product updated successfully');
        setIsModalVisible(false);
        setEditingProduct(null);
        form.resetFields();
        fetchProducts();
        return;
      }
    } catch (err) {
    
    }

    try {
      const res = await fetch(`https://course.summitglobal.id/products?id=${editingProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        message.success('Product updated successfully');
        setIsModalVisible(false);
        setEditingProduct(null);
        form.resetFields();
        fetchProducts();
      } else {
        message.error('Failed to update product');
      }
    } catch (error) {
      message.error('Error updating product');
    }
  };

  const handleDelete = async (product) => {
    try {
      const idx = localProductsData.findIndex(p => p.id === product.id);
      if (idx !== -1) {
        localProductsData[idx].stock = 0;
        message.success('Product deleted successfully');
        fetchProducts();
        return;
      }
    } catch (err) {
    
    }
    const payload = { ...product, stock: 0 };
    try {
      const res = await fetch(`https://course.summitglobal.id/products?id=${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        message.success('Product deleted successfully');
        fetchProducts();
      } else {
        message.error('Failed to delete product');
      }
    } catch (error) {
      message.error('Error deleting product');
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    form.setFieldsValue(product);
    setIsModalVisible(true);
  };

  const columns = [
    {
      title: 'Image',
      dataIndex: 'image',
      render: (image) => <Image src={image} width={50} height={50} style={{ objectFit: 'cover' }} />,
    },
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Category',
      dataIndex: 'category',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      render: (price) => `Rp ${price.toLocaleString()}`,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
    },
    {
      title: 'Action',
      render: (record) => (
        <div>
          <Button icon={<EditOutlined />} onClick={() => openEditModal(record)} style={{ marginRight: 8 }} />
          <Popconfirm title="Are you sure to delete this product?" onConfirm={() => handleDelete(record)}>
            <Button icon={<DeleteOutlined />} danger />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <h1>Products</h1>
      <div style={{ marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
        <Input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 200 }} />
        <Select placeholder="Filter by category" value={categoryFilter} onChange={setCategoryFilter} style={{ width: 200 }}>
          <Option value="">All</Option>
          {categories.map(cat => <Option key={cat} value={cat}>{cat}</Option>)}
        </Select>
        <Button icon={<ReloadOutlined />} onClick={fetchProducts} loading={loading}>Refresh</Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>Add Product</Button>
      </div>
      {loading ? <Skeleton active /> : (
        <Table
          dataSource={filteredProducts}
          columns={columns}
          rowKey="id"
          rowClassName={(record) => record.stock === 0 ? 'out-of-stock' : ''}
          pagination={{ pageSize: 10 }}
        />
      )}
      <Modal
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} onFinish={editingProduct ? handleEdit : handleAdd} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <TextArea />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="image" label="Image URL" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingProduct ? 'Update' : 'Add'}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
      <style jsx>{`
        .out-of-stock {
          opacity: 0.5;
          background-color: ${theme === 'dark' ? '#333' : '#f5f5f5'};
        }
      `}</style>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const { default: localProducts } = await import('../../data/products');
    return { props: { initialProducts: localProducts } };
  } catch (error) {
    return { props: { initialProducts: [] } };
  }
}
