
export default async function CategoryProducts(props: any) {

    const { catogoryName, productId } = await props.params;

    const searchParams = await props.searchParams;

    const color = searchParams.color;
    const size = searchParams.size;

    console.log("Category Name:", catogoryName);
    console.log("Product ID:", productId);
    console.log("Color:", color);
    console.log("Size:", size);

    return (
        <div>
            <h2>Category Products Page</h2>

            <p>Category: {catogoryName}</p>
            <p>Product ID: {productId}</p>
            <p>Color: {color}</p>
            <p>Size: {size}</p>
        </div>
    );
}
