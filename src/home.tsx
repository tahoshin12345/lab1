import Header from './header';
import Nav from './nav';
import Footer from './footer';
import './home.css';

function Home() {
    return (
        <div className="home-page">
            <Header/>
            <Nav/>
            <main className="home-content">
                <h2>Welcome to ABC e-commerce</h2>
                <p>
                    Find quality products at great prices. Browse our collection
                    and discover something you will love.
                </p>
            </main>
            <Footer/>
        </div>
    );

}
export default Home;