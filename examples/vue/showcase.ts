import type { Options } from '@vitejs/plugin-vue';
import { ElementTypes, NodeTypes } from '@vue/compiler-dom';
import type { RootNode, TemplateChildNode } from '@vue/compiler-dom';
import type { Plugin } from 'vite';

/** Options of the Vue plugin for the published demo. */
export const showcaseVueOptions: Options = {
  template: { compilerOptions: { nodeTransforms: [markComponents] } },
};

/** Adds the inspector to the published demo. The tag is added before Vite processes the page, so Vite bundles it. */
export const inspector: Plugin = {
  name: 'inspector',
  transformIndexHtml: {
    order: 'pre',
    handler: () => [
      {
        tag: 'script',
        attrs: { type: 'module' },
        children: "import '@ogcio/design-system-inspector';",
        injectTo: 'body',
      },
    ],
  },
};

/** Marks every component in a template with an attribute named after it, `<LinkButton>` with `data-gi-link-button`. */
function markComponents(node: RootNode | TemplateChildNode): void {
  if (node.type === NodeTypes.ELEMENT && node.tagType === ElementTypes.COMPONENT) {
    node.props.push({
      type: NodeTypes.ATTRIBUTE,
      name: `data-gi-${node.tag.replaceAll(/\B([A-Z])/g, '-$1').toLowerCase()}`,
      nameLoc: node.loc,
      value: undefined,
      loc: node.loc,
    });
  }
}
