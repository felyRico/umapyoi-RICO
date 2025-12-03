import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Select, Skeleton, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useAppContext } from '../../contexts/AppContext';

const { Column } = Table;
const { TextArea } = Input;
const { Option } = Select;

export default function Products({ initialProducts }) {
  const { selectedCategory, setSelectedCategory } = useAppContext();
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchTerm]);

  const filterProducts = () => {
    let filtered = products;
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    setFilteredProducts(filtered);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      message.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (values) => {
    try {
      await axios.post('/api/products', values);
      message.success('Product added successfully');
      setIsModalVisible(false);
      form.resetFields();
      fetchProducts();
    } catch (error) {
      message.error('Failed to add product');
    }
  };

  const handleEditProduct = async (values) => {
    try {
      const fullPayload = { ...values, id: editingProduct.id };
      await axios.put('/api/products', fullPayload);
      message.success('Product updated successfully');
      setIsModalVisible(false);
      setEditingProduct(null);
      form.resetFields();
      fetchProducts();
    } catch (error) {
      message.error('Failed to update product');
    }
  };

  const handleDeleteProduct = async (product) => {
    try {
      const fullPayload = { ...product, stock: 0, id: product.id };
      await axios.put('/api/products', fullPayload);
      message.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      message.error('Failed to delete product');
    }
  };

  const showModal = (product = null) => {
    setEditingProduct(product);
    if (product) {
      form.setFieldsValue(product);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingProduct(null);
    form.resetFields();
  };

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div style={{ padding: 24 }}>
      <h1>Products</h1>
      <div style={{ marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
        <Input
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: 200 }}
        />
        <Select
          placeholder="Filter by category"
          value={selectedCategory}
          onChange={setSelectedCategory}
          style={{ width: 200 }}
          allowClear
        >
          {categories.map(cat => <Option key={cat} value={cat}>{cat}</Option>)}
        </Select>
        <Button icon={<ReloadOutlined />} onClick={fetchProducts} loading={loading}>
          Refresh
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Add Product
        </Button>
      </div>
      {loading ? (
        <Skeleton active />
      ) : (
        <Table dataSource={filteredProducts} rowKey="id" pagination={{ pageSize: 10 }}>
          <Column
            title="Image"
            dataIndex="image"
            key="image"
            render={(image, record) => (
              <a href={`/products/${record.id}`}>
                <img src={image} alt="Product" style={{ width: 50, height: 50, objectFit: 'cover', cursor: 'pointer' }} />
              </a>
            )}
          />
          <Column title="Name" dataIndex="name" key="name" />
          <Column title="Category" dataIndex="category" key="category" />
          <Column title="Price" dataIndex="price" key="price" render={(price) => `$${price}`} />
          <Column
            title="Stock"
            dataIndex="stock"
            key="stock"
            render={(stock) => <span style={{ color: stock === 0 ? 'red' : 'green' }}>{stock}</span>}
          />
          <Column
            title="Action"
            key="action"
            render={(text, record) => (
              <div>
                <Button icon={<EditOutlined />} onClick={() => showModal(record)} style={{ marginRight: 8 }} />
                <Popconfirm
                  title="Are you sure to delete this product?"
                  onConfirm={() => handleDeleteProduct(record)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button icon={<DeleteOutlined />} danger />
                </Popconfirm>
              </div>
            )}
          />
        </Table>
      )}
      <Modal
        title={editingProduct ? "Edit Product" : "Add Product"}
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form form={form} onFinish={editingProduct ? handleEditProduct : handleAddProduct}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <TextArea />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <InputNumber min={0} />
          </Form.Item>
          <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
            <InputNumber min={0} />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="image" label="Image URL" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingProduct ? "Update" : "Add"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

import { products as initialProductsData } from '../../data/products';

export async function getServerSideProps() {
  return {
    props: {
      initialProducts: initialProductsData,
    },
  };
}
