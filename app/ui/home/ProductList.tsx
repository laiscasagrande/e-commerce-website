type Product = {
    id: string | number
}

type Props = {
    products: Product[]
}

export default function ProductList({products}: Props){
    return (
        <>
        {products.map((product) => (
            <main key={product.id}>
                {product.id}
            </main>
        ))}
        </>
    )
}