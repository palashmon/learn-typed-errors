import { getInputValue, renderApp, setOutput } from "./app/render";
import "./style.css";
import { runThrowExample } from "./throw-example/runThrowExample";

const root = document.querySelector<HTMLDivElement>("#app")!;

renderApp(root, [
  {
    label: "Throw: success",
    onClick: async () => {
      setOutput(await runThrowExample(getInputValue(), "success"));
    },
  },
  {
    label: "Throw: invalid input",
    onClick: async () => {
      setOutput(await runThrowExample("", "success"));
    },
  },
  {
    label: "Throw: network error",
    onClick: async () => {
      setOutput(await runThrowExample(getInputValue(), "network-error"));
    },
  },
]);
