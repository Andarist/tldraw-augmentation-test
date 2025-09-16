import { Editor } from "tldraw";

declare module "@tldraw/tlschema" {
  export interface GlobalShapePropsMap {
    foo: TLBaseShape<
      "bar",
      {
        b: number;
      }
    >;
  }
}

declare const editor: Editor;

editor.createShape({
  // @ts-expect-error
  type: "foo",
  props: {
    a: "v",
  },
});

editor.createShape({
  type: "bar",
  props: {
    b: 1,
  },
});
