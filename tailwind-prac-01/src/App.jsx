import './App.css'

function App() {

  function onClick() {
    console.log("hello");
  }

  function handleChange(e) {
    console.log("Input changed:", e.target.value);
  }

  return (
    <div className="p-6">

      <div
        className="w-40 h-40 bg-blue-500 hover:bg-blue-700 rounded-xl cursor-pointer mb-4"
        onClick={onClick} >
      </div>

      <div
        className="w-40 h-40 bg-red-500 hover:bg-red-700 rounded-xl cursor-pointer mb-4"
        onClick={() => console.log("red div")}
      ></div>

      <input 
        onChange={handleChange}
        type="text"
        className="border border-gray-400 p-2 rounded"
        placeholder="Type something..."
      />

    </div>
  );
}

export default App;
