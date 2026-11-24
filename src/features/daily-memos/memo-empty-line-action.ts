import { Extension } from "@tiptap/react";
import { GapCursor } from "@tiptap/pm/gapcursor";
import { Plugin, PluginKey, type Selection } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import type { EditorView } from "@tiptap/pm/view";

// An empty root paragraph is replaced; a gap inserts without replacing either neighbour.
export function memoInsertionRange(selection: Selection) {
  const { $from } = selection;
  if (!selection.empty) return null;
  if (selection instanceof GapCursor && $from.depth === 0) {
    return { from: $from.pos, to: $from.pos };
  }
  if ($from.depth !== 1 || $from.parent.type.name !== "paragraph" || $from.parent.content.size) {
    return null;
  }
  return { from: $from.before(), to: $from.after() };
}

function rootGapAtHeight(view: EditorView, y: number) {
  const bounds = view.dom.getBoundingClientRect();
  if (y < bounds.top || y >= bounds.bottom) return null;

  const doc = view.state.doc;
  let offset = 0;
  for (let index = 0; index < doc.childCount; index++) {
    const node = doc.child(index);
    const element = view.nodeDOM(offset);
    if (!(element instanceof HTMLElement)) return null;
    const rect = element.getBoundingClientRect();
    if (y < rect.top) {
      if (index === 0) return node.isTextblock ? null : 0;
      const betweenInfoBlocks = node.type.name === "memoInfoBlock" &&
        doc.child(index - 1).type.name === "memoInfoBlock";
      return betweenInfoBlocks ? offset : null;
    }
    if (y < rect.bottom) return null;
    offset += node.nodeSize;
  }
  return doc.lastChild?.type.name === "memoInfoBlock" ? offset : null;
}

export const MemoEmptyLineAction = Extension.create({
  name: "memoEmptyLineAction",

  addProseMirrorPlugins() {
    const pluginKey = new PluginKey("memoEmptyLineAction");
    const activateGap = (view: EditorView, event: MouseEvent) => {
      if (!view.editable || event.button !== 0 || event.shiftKey) return false;
      const onGapWidget = event.target instanceof Element &&
        event.target.classList.contains("daily-memo-empty-line--gap");
      if (event.target !== view.dom && !onGapWidget) return false;
      const pos = rootGapAtHeight(view, event.clientY);
      if (pos === null) return false;

      event.preventDefault();
      view.dispatch(view.state.tr.setSelection(new GapCursor(view.state.doc.resolve(pos)))
        .setMeta(pluginKey, { focused: true }));
      view.focus();
      return true;
    };

    return [
      new Plugin({
        key: pluginKey,
        state: {
          apply(transaction, focused) {
            return transaction.getMeta(pluginKey)?.focused ?? focused;
          },
          init: () => false,
        },
        props: {
          handleDOMEvents: {
            blur: (view) => {
              const activeElement = document.activeElement;
              if (
                activeElement instanceof Element &&
                activeElement.closest(".daily-memo-empty-line-action")
              ) {
                return false;
              }

              view.dispatch(view.state.tr.setMeta(pluginKey, { focused: false }));
              return false;
            },
            focus: (view) => {
              view.dispatch(view.state.tr.setMeta(pluginKey, { focused: true }));
              return false;
            },
            mousedown: activateGap,
            pointerdown: activateGap,
          },
          decorations: (state) => {
            if (!pluginKey.getState(state)) {
              return DecorationSet.empty;
            }

            const range = memoInsertionRange(state.selection);
            if (!range) return DecorationSet.empty;

            if (range.from === range.to) {
              return DecorationSet.create(state.doc, [
                Decoration.widget(
                  range.from,
                  () => {
                    const element = document.createElement("div");
                    element.className =
                      "daily-memo-empty-line daily-memo-empty-line--gap";
                    element.contentEditable = "false";
                    element.setAttribute("aria-hidden", "true");
                    return element;
                  },
                  {
                    key: `daily-memo-empty-line-gap-${range.from}`,
                    side: -1,
                  },
                ),
              ]);
            }

            return DecorationSet.create(state.doc, [
              Decoration.node(
                range.from,
                range.to,
                { class: "daily-memo-empty-line" },
              ),
            ]);
          },
        },
      }),
    ];
  },
});
