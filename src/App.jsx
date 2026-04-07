import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './App.css';
import Name from './name.jsx';
import Price from './price.jsx';
import Description from './description.jsx';
import Image from './image.jsx';
import product from './product.js';

export default function App() {
  const firstName="SABER"
  return (
    <div className="App">
      <div className="app-container">
        <Card style={{ width: '18rem' }}>
          <Image product={product}/>
          <div style={{ padding: '2rem' }}/>
          <Card.Body>
            <Card.Title><Name product={product}/></Card.Title>
            <Card.Text>
              <Description product={product}/>
            </Card.Text>
            <Button variant="primary"><Price product={product}/></Button>
          </Card.Body>
        </Card>
        <div className="greeting-section">
            <h3>
              {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
            </h3>
            {firstName && (
              <div className="greeting-image-container">
                <Image product={product}/>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
