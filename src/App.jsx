import { Provider } from "react-redux";
import "./App.css";
import PasswordGeneratorRedux from "./components/passwordGeneratorRedux/PasswordGeneratorRedux";
import PasswordGeneratorUseState from "./components/passwordGeneratorUseState/PasswordGeneratorUseState";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <div>
        <PasswordGeneratorUseState />

        <PasswordGeneratorRedux />
      </div>
    </Provider>
  );
}
export default App;
