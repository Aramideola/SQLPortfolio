import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import './App.css';

import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';
import ProjectDetails from './components/ProjectDetails';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Dashboard} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/project/:id" component={ProjectDetails} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
