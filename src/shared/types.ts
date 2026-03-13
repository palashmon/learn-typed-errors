export type UserDto = {
  id: number;
  name: string;
};

export type User = {
  id: number;
  displayName: string;
};

export type DemoCase = "success" | "invalid-input" | "network-error" | "parse-error";
