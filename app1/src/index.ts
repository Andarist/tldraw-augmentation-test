import { Editor } from "tldraw";

declare module "@tldraw/tlschema" {
  export interface GlobalShapePropsMap {
    foo: TLBaseShape<
      "foo",
      {
        a: string;
      }
    >;
  }
}

declare const editor: Editor;

editor.createShape({
  type: "foo",
  props: {
    a: "v",
  },
});

editor.createShape({
  // @ts-expect-error
  type: "bar",
  props: {
    b: 1,
  },
});
