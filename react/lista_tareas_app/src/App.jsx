import "./App.css";
import Todo_List from "./components/Todo_List";
import Title from "./components/Title";
import WishList from "./components/wishlist/WishList";

function App() {
  return (
   
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 min-h-screen flex flex-col items-center justify-center">
      <Title title="Lista de deseos" />
      <WishList />
    </div>
  );
}

export default App
