import { formatInitialError } from "./add-error-demo/initial";
import { getInputValue, renderApp, setOutput } from "./app/render";
import { runNeverthrowExample } from "./neverthrow-example/runNeverthrowExample";
import { parseError } from "./shared/errors";
import "./style.css";
import { runThrowExample } from "./throw-example/runThrowExample";
import { runTsUnionExample } from "./ts-union-example/runTsUnionExample";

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
  {
    label: "TS union: parse error",
    onClick: async () => {
      setOutput(await runTsUnionExample(getInputValue(), "parse-error"));
    },
  },
  {
    label: "neverthrow: success",
    onClick: async () => {
      setOutput(await runNeverthrowExample(getInputValue(), "success"));
    },
  },
  {
    label: "neverthrow: invalid input",
    onClick: async () => {
      setOutput(await runNeverthrowExample("", "success"));
    },
  },
  {
    label: "neverthrow: network error",
    onClick: async () => {
      setOutput(await runNeverthrowExample(getInputValue(), "network-error"));
    },
  },
  {
    label: "Exhaustive switch demo",
    onClick: async () => {
      const text = ["Current exhaustive formatter result:", formatInitialError(parseError("JSON parse failed"))].join(
        "\n"
      );
      setOutput(text);
    },
  },
]);
