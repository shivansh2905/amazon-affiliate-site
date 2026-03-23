function ProductCard({ title, price, link, image }) {
    return (
      <div style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginBottom: "15px"
      }}>
        <img src={image} width="150" />
        <h3>{title}</h3>
        <p>{price}</p>
  
        <a href={link} target="_blank">
          <button>Buy on Amazon</button>
        </a>
      </div>
    );
  }
  
  export default ProductCard;