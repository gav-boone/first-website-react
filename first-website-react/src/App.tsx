import Alert from "./components/Alert";
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["San Francisco", "Houston", "Modesto"];
  const handleSelectItem = (item: string) => console.log(item);

	const alertMessage = (
		<>
			[WARNING] Pay attention to me
		</>
	)

  return (
    <div>
			{alertMessage && <Alert>{alertMessage}</Alert>}
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
    </div>
  );
}

export default App;
