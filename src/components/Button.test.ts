import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from './Button.vue';

describe('Button Component', () => {
  it('renders button with correct text', () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Click Me',
      },
    });

    expect(wrapper.text()).toContain('Click Me');
    expect(wrapper.find('button').exists()).toBe(true);
  });

  it('emits click event when clicked', async () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Click Me',
      },
    });

    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')?.length).toBe(1);
  });

  it('is disabled when disabled prop is true', () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Disabled Button',
        disabled: true,
      },
    });

    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
    expect(wrapper.find('button').attributes('disabled')).toBe('');
  });

  it('has correct class when type is primary', () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Primary Button',
        type: 'primary',
      },
    });

    expect(wrapper.find('button').classes()).toContain('button--primary');
  });

  it('has correct class when type is secondary', () => {
    const wrapper = mount(Button, {
      props: {
        text: 'Secondary Button',
        type: 'secondary',
      },
    });

    expect(wrapper.find('button').classes()).toContain('button--secondary');
  });
});
