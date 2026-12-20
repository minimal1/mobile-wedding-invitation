/**
 * 배포 전 '하얀 화면' 방지 스모크 테스트
 * (mobile-wedding-card-skill 의 test_render_jsdom.js 를 React 버전으로)
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { weddingConfig } from '@/entities/wedding';

async function renderAt(hash: string) {
  window.location.hash = hash;
  await act(async () => {
    render(<App />);
  });
}

async function openSheet(label: string) {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: label }));
  });
  return screen.getByRole('heading', { level: 2 }).textContent ?? '';
}

afterEach(cleanup);

const { groom, venue } = weddingConfig;

describe('모든 화면이 빈 화면 없이 그려진다', () => {
  it('한 장 카드: 이름·일시·장소·혼주가 보이고, 버튼마다 시트가 열린다', async () => {
    await renderAt('#/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
    expect(screen.getByText(venue.name)).toBeTruthy();
    expect(screen.getByLabelText(/오후 3시/)).toBeTruthy();
    expect(screen.getByText(groom.father.name, { exact: false })).toBeTruthy();

    expect(await openSheet('인사말')).toBe('인사말');
    expect(screen.getByText(weddingConfig.greeting[0])).toBeTruthy();

    expect(await openSheet('오시는 길')).toBe('오시는 길');
    expect(screen.getByRole('img', { name: /도보/ })).toBeTruthy();

    expect(await openSheet('사진')).toBe('사진');
    expect(screen.getAllByRole('button', { name: /크게 보기/ }).length).toBeGreaterThan(0);

    expect(await openSheet('혼례 순서')).toBe('혼례 순서');
    expect(screen.getByText(weddingConfig.ceremony[2].title)).toBeTruthy();

    expect(await openSheet('마음 전하기')).toBe('마음 전하실 곳');
    expect(screen.getByText('신랑 측')).toBeTruthy();

    expect(await openSheet('청첩장 공유하기')).toBe('청첩장 공유하기');
    expect(screen.getByRole('button', { name: /링크 복사/ })).toBeTruthy();
  });

  it('예전 큰 글씨 주소(#/elder)로 들어와도 청첩장이 보인다', async () => {
    await renderAt('#/elder');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
  });
});
