import { newSpecPage } from '@stencil/core/testing';
import { SkButton } from './sk-button';

describe('sk-button', () => {
  it('renders', async () => {
    const { root } = await newSpecPage({
      components: [SkButton],
      html: '<sk-button></sk-button>',
    });
    expect(root).toEqualHtml(`
      <sk-button>
        <mock:shadow-root>
          <div>
            Hello, World! I'm
          </div>
        </mock:shadow-root>
      </sk-button>
    `);
  });

  it('renders with values', async () => {
    const { root } = await newSpecPage({
      components: [SkButton],
      html: `<sk-button first="Stencil" last="'Don't call me a framework' JS"></sk-button>`,
    });
    expect(root).toEqualHtml(`
      <sk-button first="Stencil" last="'Don't call me a framework' JS">
        <mock:shadow-root>
          <div>
            Hello, World! I'm Stencil 'Don't call me a framework' JS
          </div>
        </mock:shadow-root>
      </sk-button>
    `);
  });
});
