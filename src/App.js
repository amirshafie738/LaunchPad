
import './App.css';
import Logo from './component/Logo/Logo';
import Header from './component/header/header';
import Main from './component/main/main';
import Comment from './component/comment/comment';
function App() {
  return (
    <div className="App">
      <Header/>
      <Main/>
      <Logo/>
     <Comment/>
    </div>
  );
}

export default App;
