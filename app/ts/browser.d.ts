// app/index.html で作成する vis.js と Vue のオブジェクト
type GraphNode = { id: number, label: string, group: string };
type NodeUpdate = { id: number, label?: string, group?: string };

declare const nodes: {
  get(id: number): GraphNode | null;
  getIds(): number[];
  add(items: GraphNode[]): void;
  update(items: NodeUpdate | NodeUpdate[]): void;
  remove(ids: number[]): void;
  clear(): void;
};
declare const edges: {
  add(items: { id: number, from: string, to: string, arrows: string }[]): void;
  remove(ids: number[]): void;
  clear(): void;
};
declare const network: {
  getSelectedNodes(): number[];
  setSelection(selection: { nodes: number[] }): void;
  getPositions(): Record<number, { x: number, y: number }>;
  moveTo(options: {
    position: { x: number, y: number },
    animation: { duration: number, easingFunction: string },
    scale: number
  }): void;
};
declare let baseNumbers: number;
declare const selectedNode: { nodeId: number | null };
declare const operation: {
  addButtonDisabled: boolean;
  removeButtonDisabled: boolean;
  searchButtonDisabled: boolean;
};
