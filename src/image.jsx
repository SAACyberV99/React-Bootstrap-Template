export default function Image({product}){
    console.log(product)
    return(
        <img 
            src={product.image}
            alt={product.name}
            style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                display: 'block'
            }}
        />
    );
}
