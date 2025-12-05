// Product controller (simple in-memory implementation)
let products = [];

export const addproduct = (req, res) => {
    const { name, price, category } = req.body;

    // Validate input
    if (!name || price === undefined || price === null) {
        return res.status(400).json({
            message: 'Product name and price are required'
        });
    }

    const newProduct = {
        id: products.length + 1,
        name,
        price,
        category: category || null,
        created_at: new Date()
    };

    products.push(newProduct);

    return res.status(201).json({ message: 'Product added successfully', product: newProduct });
};
    // update the product
app.put('/products/:id', (req, res) => {
    const { name, price, category } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?';
    db.query(sql, [name, price, category, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Product updated successfully' });
    });
});
// delete the product