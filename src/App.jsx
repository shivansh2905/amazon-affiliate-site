import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Best Amazon Deals 🔥</h1>

      <ProductCard 
        title="Noise Smart Watch"
        price="₹1,999"
        link="YOUR_AFFILIATE_LINK_HERE"
        image="https://via.placeholder.com/150"
      />

      <ProductCard 
        title="Boat Headphones"
        price="₹1,499"
        link="YOUR_AFFILIATE_LINK_HERE"
        image="https://via.placeholder.com/150"
      />

    </div>
  );
}

export default App;