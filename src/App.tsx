import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Library from './pages/Library';
import Sidebar from './components/Sidebar/Sidebar';
import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main>
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/library" component={Library} />
          </Switch>
        </main>
      </div>
    </Router>
  );
};

export default App;