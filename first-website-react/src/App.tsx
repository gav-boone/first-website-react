import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["San Francisco", "Houston", "Modesto"];
  const handleSelectItem = (item: string) => console.log(item);
  const handleClick = () => console.log("Something");
  const alertMessage = <>[WARNING] Pay attention to me</>;

  return (
    <div>
      {alertMessage && <Alert>{alertMessage}</Alert>}
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
      <div style={{ height: "10px" }}></div>
      <Button color="secondary" displayText="press" onClick={handleClick} />
    </div>
  );
}

export default App;
