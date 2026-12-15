import Header from "../components/header";
import Nav from "../components/nav";
import Footer from "../components/footer";
import "../styles/products.css";

function Products() {
    return (
        <div className="products-page">
            <Header />
            <Nav />
            <main className="products-content">
                <h2>Products</h2>
                <table className="products-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Product 1</td>
                            <td>$10.00</td>
                        </tr>
                        <tr>
                            <td>Product 2</td>
                            <td>$20.00</td>
                        </tr>
                    </tbody>
                </table>
            </main>
            <Footer />
        </div>
    );
}

export default Products;