import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  FilterChip,
  FloatingTab,
  FloatingTabBar,
  FloatingTabIcon,
  ListingCrossLink,
  MenuBanner,
  MenuDrawer,
  MenuRow,
  OccasionThumb,
} from '../index';

describe('MenuDrawer', () => {
  it('shows the title, back and close, and closes on the close button and Escape', () => {
    const onClose = vi.fn();
    const onBack = vi.fn();
    render(
      <MenuDrawer open onClose={onClose} title="Birthday" onBack={onBack}>
        <p>Level content</p>
      </MenuDrawer>,
    );
    expect(screen.getByRole('dialog', { name: 'Birthday' })).toBeInTheDocument();
    expect(screen.getByText('Level content')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('writes "Back" beside the arrow when there is no title, and hides back on the first level', () => {
    const { rerender } = render(<MenuDrawer open onClose={() => {}} onBack={() => {}} />);
    expect(screen.getByText('Back')).toBeInTheDocument();
    rerender(<MenuDrawer open onClose={() => {}} title="Menu" />);
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
  });

  it('closes when the dimmed page is tapped', () => {
    const onClose = vi.fn();
    render(<MenuDrawer open onClose={onClose} title="Menu" />);
    fireEvent.click(document.querySelector('.hs-mdrawer__scrim') as Element);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('stays mounted but inert and hidden while closed', () => {
    render(<MenuDrawer open={false} onClose={() => {}} title="Menu" />);
    const root = document.querySelector('.hs-mdrawer') as HTMLElement;
    expect(root).not.toHaveClass('hs-mdrawer--open');
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect((document.querySelector('.hs-mdrawer__panel') as HTMLElement & { inert: boolean }).inert).toBe(true);
  });

  it('renders inside the container it is given', () => {
    const box = document.createElement('div');
    document.body.appendChild(box);
    render(<MenuDrawer open onClose={() => {}} title="Menu" container={box} />);
    expect(box.querySelector('.hs-mdrawer--contained')).not.toBeNull();
    box.remove();
  });
});

describe('MenuRow', () => {
  it('renders a section header with its count as a heading', () => {
    render(<MenuRow variant="section" label="Send a card" count="1,914 cards" />);
    const heading = screen.getByRole('heading', { name: /Send a card/ });
    expect(heading).toHaveTextContent('1,914 cards');
  });

  it('is a link with href and a button without', () => {
    render(
      <>
        <MenuRow variant="sub" label="For her" href="/for-her" />
        <MenuRow variant="main" label="Birthday" onClick={() => {}} />
      </>,
    );
    expect(screen.getByRole('link', { name: 'For her' })).toHaveAttribute('href', '/for-her');
    expect(screen.getByRole('button', { name: 'Birthday' })).toBeInTheDocument();
  });

  it('draws a chevron on main rows only and an arrow on the All row', () => {
    const { container } = render(
      <>
        <MenuRow variant="main" label="Birthday" />
        <MenuRow variant="sub" label="For her" />
        <MenuRow variant="all" label="All birthday cards" />
      </>,
    );
    expect(container.querySelectorAll('.hs-mrow__chev')).toHaveLength(1);
    expect(container.querySelector('.hs-mrow--main .hs-mrow__chev')).not.toBeNull();
    expect(container.querySelector('.hs-mrow--all .hs-mrow__arrow')).not.toBeNull();
  });

  it('marks current and disabled rows, and a disabled row does not fire', () => {
    const onClick = vi.fn();
    render(
      <>
        <MenuRow label="Here" current />
        <MenuRow label="Off" disabled onClick={onClick} href="/off" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Here' })).toHaveAttribute('aria-current', 'page');
    const off = screen.getByRole('button', { name: 'Off' });
    expect(off).toBeDisabled();
    fireEvent.click(off);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('drops the divider when asked', () => {
    const { container } = render(<MenuRow variant="sub" label="Last" divider={false} />);
    expect(container.querySelector('.hs-mrow--divider')).toBeNull();
  });
});

describe('MenuBanner', () => {
  it('is a link with href, a heading without, and a skeleton while loading', () => {
    const { rerender, container } = render(<MenuBanner title="Holiday" image="/a.webp" href="/holiday" />);
    expect(screen.getByRole('link', { name: 'Holiday' })).toHaveAttribute('href', '/holiday');
    expect(container.querySelector('.hs-mbanner--art')).not.toBeNull();

    rerender(<MenuBanner title="Graduation" />);
    expect(screen.getByRole('heading', { name: 'Graduation' })).toBeInTheDocument();
    expect(container.querySelector('.hs-mbanner--art')).toBeNull();

    rerender(<MenuBanner title="Wedding" loading />);
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });
});

describe('OccasionThumb', () => {
  it('toggles as a button and marks the current page as a link', () => {
    const { rerender } = render(<OccasionThumb label="Birthday" image="/b.webp" selected onClick={() => {}} />);
    expect(screen.getByRole('button', { name: 'Birthday' })).toHaveAttribute('aria-pressed', 'true');
    rerender(<OccasionThumb label="Birthday" href="/birthday" selected />);
    expect(screen.getByRole('link', { name: 'Birthday' })).toHaveAttribute('aria-current', 'page');
  });
});

describe('FilterChip', () => {
  it('reports selection with aria-pressed and shows a count above zero', () => {
    const { rerender } = render(<FilterChip label="All" selected />);
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
    rerender(<FilterChip label="Filters" count={2} />);
    const chip = screen.getByRole('button', { name: /Filters/ });
    expect(chip).not.toHaveAttribute('aria-pressed');
    expect(chip).toHaveTextContent('2');
    rerender(<FilterChip label="Filters" count={0} />);
    expect(screen.getByRole('button', { name: 'Filters' })).not.toHaveTextContent('0');
  });
});

describe('ListingCrossLink', () => {
  it('links to the other listing', () => {
    render(<ListingCrossLink question="Looking for birthday invitations?" action="See 80 birthday invitations" href="/inv" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/inv');
    expect(link).toHaveTextContent('Looking for birthday invitations?');
    expect(link).toHaveTextContent('See 80 birthday invitations');
  });
});

describe('FloatingTabBar', () => {
  it('names the navigation, marks the current tab and slides away when hidden', () => {
    const onDiscover = vi.fn();
    const { rerender } = render(
      <FloatingTabBar>
        <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} href="/" current />
        <FloatingTab label="Discover" icon={<FloatingTabIcon name="discover" />} onClick={onDiscover} />
      </FloatingTabBar>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toHaveClass('hs-ftabs--floating');
    expect(screen.getByRole('link', { name: 'For You' })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: 'Discover' }));
    expect(onDiscover).toHaveBeenCalledTimes(1);

    rerender(
      <FloatingTabBar hidden floating={false}>
        <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} />
      </FloatingTabBar>,
    );
    const bar = document.querySelector('.hs-ftabs') as HTMLElement;
    expect(bar).toHaveClass('hs-ftabs--hidden');
    expect(bar).not.toHaveClass('hs-ftabs--floating');
  });

  it('forwards the ref of a tab, so it can be a menu trigger', () => {
    const ref = { current: null as HTMLElement | null };
    render(<FloatingTab ref={ref} label="Profile" icon={<FloatingTabIcon name="profile" />} />);
    expect(ref.current?.tagName).toBe('BUTTON');
  });
});
