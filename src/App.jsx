const Button = (props) => {
  const { children = "text", variant = "bg-black" } = props;

  return (
    <button
      className={`h-10 px-6 font-semibold rounded-md ${variant} text-white`}
      type="submit"
    >
      {children}
    </button>
  );
};

function App() {
  return (
    <div className="flex justify-center bg-blue-600 min-h-screen items-center">
      <div className="flex gap-x-3">
        <Button variant="bg-red-500">Red</Button>
        <Button variant="bg-green-500">Green</Button>
        <Button variant="bg-yellow-500">Yellow</Button>
      </div>
    </div>
  );
}

export default App;
