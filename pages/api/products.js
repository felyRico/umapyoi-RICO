import { products } from '../../data/products';

let localProducts = [...products];

export default async function handler(req, res) {
  const { method } = req;

  try {
    switch (method) {
      case 'GET':
        if (req.query.id) {
          const product = localProducts.find(p => p.id === parseInt(req.query.id));
          if (product) {
            res.status(200).json(product);
          } else {
            res.status(404).json({ error: 'Product not found' });
          }
        } else {
          res.status(200).json(localProducts);
        }
        break;
      case 'POST':
        const newId = Math.max(...localProducts.map(p => p.id)) + 1;
        const newProduct = { ...req.body, id: newId, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
        localProducts.push(newProduct);
        res.status(201).json(newProduct);
        break;
      case 'PUT':
        const { id, ...data } = req.body;
        const index = localProducts.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
          localProducts[index] = { ...localProducts[index], ...data, updated_at: new Date().toISOString() };
          res.status(200).json(localProducts[index]);
        } else {
          res.status(404).json({ error: 'Product not found' });
        }
        break;
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
