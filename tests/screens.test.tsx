import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import CategorySelectScreen from '../src/screens/CategorySelect';
import GameSetupScreen from '../src/screens/GameSetup';
import RevealRolesScreen from '../src/screens/RevealRoles';
import RoundEndScreen from '../src/screens/RoundEnd';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const FRUITS = ['manzana', 'banana', 'pera', 'uva', 'kiwi', 'mango', 'papaya', 'coco', 'higo', 'melón'];
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const button = (name: RegExp) => screen.getByRole('button', { name });

const fetchMock = vi.fn();

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('lowering players also lowers impostors, so the round can start', () => {
  const onStartGame = vi.fn();
  render(<GameSetupScreen categoryName="Fútbol" onStartGame={onStartGame} onBack={() => {}} />);

  for (let i = 0; i < 3; i++) fireEvent.click(button(/agregar impostor/i));
  for (let i = 0; i < 2; i++) fireEvent.click(button(/quitar jugador/i));
  fireEvent.click(button(/comenzar ronda/i));

  expect(onStartGame).toHaveBeenCalledWith(3, 2);
});

test('dragging the players slider clamps impostors too', () => {
  const onStartGame = vi.fn();
  render(<GameSetupScreen categoryName="Fútbol" onStartGame={onStartGame} onBack={() => {}} />);
  const [players, impostors] = screen.getAllByRole('slider');

  fireEvent.change(players, { target: { value: '20' } });
  fireEvent.change(impostors, { target: { value: '19' } });
  fireEvent.change(players, { target: { value: '3' } });
  fireEvent.click(button(/comenzar ronda/i));

  expect(onStartGame).toHaveBeenCalledWith(3, 2);
});

test('a failed random category shows the error', async () => {
  fetchMock.mockImplementation(async () => json({ error: 'No se pudo generar la categoría.' }, 500));
  render(<CategorySelectScreen onCategorySelect={() => {}} onBack={() => {}} />);

  fireEvent.click(button(/absurda/i));
  fireEvent.click(button(/absurda/i));

  expect((await screen.findByRole('alert')).textContent).toBe('No se pudo generar la categoría.');
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test('a random category that arrives normally is selected', async () => {
  fetchMock
    .mockResolvedValueOnce(json({ words: ['frutas ricas'] }))
    .mockResolvedValueOnce(json({ words: FRUITS }));
  const onCategorySelect = vi.fn();
  render(<CategorySelectScreen onCategorySelect={onCategorySelect} onBack={() => {}} />);

  fireEvent.click(button(/absurda/i));

  await waitFor(() => expect(onCategorySelect).toHaveBeenCalledTimes(1));
  expect(onCategorySelect.mock.calls[0][1]).toEqual({ name: 'Frutas ricas', words: FRUITS });
});

test('a late random category does not override the one the player chose', async () => {
  let deliver!: (response: Response) => void;
  fetchMock
    .mockResolvedValueOnce(json({ words: ['frutas raras'] }))
    .mockImplementationOnce(() => new Promise((resolve) => (deliver = resolve)));
  const onCategorySelect = vi.fn();
  render(<CategorySelectScreen onCategorySelect={onCategorySelect} onBack={() => {}} />);

  fireEvent.click(button(/absurda/i));
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  fireEvent.click(button(/fútbol/i));
  deliver(json({ words: FRUITS }));
  await wait(700);

  expect(onCategorySelect.mock.calls.map(([id]) => id)).toEqual(['futbol']);
});

test('going back or leaving the screen cancels a pending selection', async () => {
  const onCategorySelect = vi.fn();
  const { unmount } = render(<CategorySelectScreen onCategorySelect={onCategorySelect} onBack={() => {}} />);
  fireEvent.click(button(/fútbol/i));
  fireEvent.click(button(/volver/i));
  await wait(400);
  expect(onCategorySelect).not.toHaveBeenCalled();

  fireEvent.click(button(/fútbol/i));
  unmount();
  await wait(400);
  expect(onCategorySelect).not.toHaveBeenCalled();
});

test('cancelling the custom category while it loads discards it', async () => {
  let deliver!: (response: Response) => void;
  fetchMock.mockImplementationOnce(() => new Promise((resolve) => (deliver = resolve)));
  const onCategorySelect = vi.fn();
  render(<CategorySelectScreen onCategorySelect={onCategorySelect} onBack={() => {}} />);

  fireEvent.click(button(/personalizada/i));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'frutas del bosque' } });
  fireEvent.click(button(/^generar$/i));
  fireEvent.click(button(/cancelar/i));
  deliver(json({ words: FRUITS }));
  await wait(500);

  expect(onCategorySelect).not.toHaveBeenCalled();
});

test.each([
  [[2], 'El impostor era', 'Jugador 2'],
  [[1, 3], 'Los impostores eran', 'Jugadores 1 y 3'],
  [[1, 3, 5], 'Los impostores eran', 'Jugadores 1, 3 y 5'],
])('the round end reveals impostors %j only on request', (impostorNumbers, title, text) => {
  render(
    <RoundEndScreen
      categoryName="Fútbol"
      word="arquero"
      impostorNumbers={impostorNumbers}
      onNewRound={() => {}}
      onChangeCategory={() => {}}
      onHome={() => {}}
    />
  );
  expect(screen.queryByText(text)).toBeNull();
  expect(screen.queryByText('arquero')).toBeNull();

  fireEvent.click(button(/revelar/i));

  expect(screen.getByText(title)).toBeTruthy();
  expect(screen.getByText(text)).toBeTruthy();
  expect(screen.getByText('arquero')).toBeTruthy();
});

test('the pass screen has a color per player and never hints at the role', async () => {
  const passScreens = async (roles: Array<'normal' | 'impostor'>) => {
    const onComplete = vi.fn();
    render(
      <RevealRolesScreen
        players={roles.map((role, i) => ({ id: i + 1, role }))}
        word="arquero"
        onComplete={onComplete}
        onBack={() => {}}
      />
    );
    const seen: string[] = [];
    for (const role of roles) {
      const ready = await screen.findByRole('button', { name: /estoy listo/i });
      seen.push(screen.getByTestId('reveal-screen').outerHTML.replace(/opacity: [\d.]+;?|transform: [^;"]+;?/g, ''));
      expect(screen.queryByText('arquero')).toBeNull();
      fireEvent.click(ready);
      fireEvent.click(await screen.findByRole('button', { name: /ver mi rol/i }));
      await screen.findByText(role === 'impostor' ? 'IMPOSTOR' : 'arquero');
      fireEvent.click(await screen.findByRole('button', { name: /siguiente|empezar a jugar/i }));
    }
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
    cleanup();
    return seen.map((html) => html.match(/background-color: [^;"]+/)?.[0]);
  };

  const first = await passScreens(['normal', 'impostor']);
  const second = await passScreens(['impostor', 'normal']);
  expect(first[0]).toBeTruthy();
  expect(first[0]).not.toBe(first[1]);
  expect(second).toEqual(first);
});
