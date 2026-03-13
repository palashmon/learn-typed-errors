type ButtonConfig = {
  label: string;
  onClick: () => void;
};

export function renderApp(root: HTMLElement, buttons: ButtonConfig[]): void {
  root.innerHTML = `
    <div style="font-family: Arial, sans-serif; max-width: 960px; margin: 0 auto; padding: 24px; line-height: 1.5;">
      <h1>Learn Typed Errors</h1>
      <p>Compare throw, plain TypeScript unions, and neverthrow.</p>

      <div id="buttons"></div>

      <div style="margin-bottom: 12px;">
        <label>
          Input:
          <input id="user-input" value="John Doe" style="margin-left: 8px; padding: 6px 8px;" />
        </label>
      </div>

      <pre id="output"></pre>
    </div>
  `;

  const buttonsRoot = mustGetElement<HTMLDivElement>("buttons");
  const output = mustGetElement<HTMLPreElement>("output");

  buttons.forEach(({ label, onClick }) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.classList.add("counter");
    button.onclick = () => {
      output.textContent = "Running...";
      onClick();
    };
    buttonsRoot.appendChild(button);
  });
}

export function getInputValue(): string {
  return mustGetElement<HTMLInputElement>("user-input").value;
}

export function setOutput(text: string): void {
  mustGetElement<HTMLPreElement>("output").textContent = text;
}

function mustGetElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Missing element: ${id}`);
  }

  return element as T;
}
