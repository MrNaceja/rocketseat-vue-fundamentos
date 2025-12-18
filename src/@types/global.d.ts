export {};

declare global {
  type Task = {
    id: number;
    title: string;
    isDone: boolean;
  };
}
