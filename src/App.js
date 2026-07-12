
import './App.css';
import Logo from './component/Logo/Logo';
import Header from './component/header/header';
import Main from './component/main/main';
import Comment from './component/comment/comment';
import Footer from './component/footer/footer';
function App() {
  return (
    <div className="App">
      <Header/>
      <Main/>
      <Logo/>
     <Comment/>
     <Footer/>
    </div>
  );
}

export default App;
