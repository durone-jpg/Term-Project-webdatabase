import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button'; // Importing Material-UI Button for consistent styling

function ProductCard({ product, addToCart }) {
    return (
        <Card sx={{ maxWidth: 275, padding: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <CardContent>
                <Typography>
                    <img src={product.image} width="100" alt={product.title} />
                </Typography>
                <Typography variant="h6" gutterBottom>
                    {product.title}
                </Typography>
                <Typography>
                    {product.category}
                </Typography>
                <Typography variant="button" gutterBottom sx={{ display: 'block' }}>
                    ${product.price}
                </Typography>
                <Typography>
                    Rating {product.rating.rate}
                </Typography>
            </CardContent>
            <Button 
                variant="contained" 
                color="primary" 
                onClick={() => addToCart(product)} 
                sx={{ marginBottom: 2 }} // Adding some margin at the bottom of the button
            >
                Add to Cart
            </Button>
        </Card>
    );
}

export default function ProductGrid({ products, addToCart }) {
    return (
        <Grid container rowSpacing={2} spacing={2}>
            {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}> {/* Responsive grid items */}
                    <ProductCard product={product} addToCart={addToCart} />
                </Grid>
            ))}
        </Grid>
    );
}