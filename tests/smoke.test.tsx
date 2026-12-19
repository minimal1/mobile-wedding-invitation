/**
 * 배포 전 '하얀 화면' 방지 스모크 테스트
 * (mobile-wedding-card-skill 의 test_render_jsdom.js 를 React 버전으로)
 */
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { fullName, weddingConfig } from '@/entities/wedding';

async function renderAt(hash: string) {
  window.location.hash = hash;
  await act(async () => {
    render(<App />);
  });
}

afterEach(cleanup);

const { groom, bride, venue } = weddingConfig;

describe('모든 페이지가 빈 화면 없이 그려진다', () => {
  it('친구용: 표지 → 인사말 → 일시 → 갤러리 → 오시는 길 → 계좌 → 공유', async () => {
    await renderAt('#/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of [weddingConfig.greetingTitle.join(''), '오후 3시', '우리의 시간', '궁중의례원', '전해 주세요', '청첩장 공유하기']) {
      expect(headings.some((h) => h.includes(title))).toBe(true);
    }
    expect(screen.getAllByRole('button', { name: /크게 보기/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole('img', { name: /도보/ })).toBeTruthy();
    expect(screen.getByText('신랑 측')).toBeTruthy();
  });

  it('어르신용: 핵심 정보 4가지 (일자, 장소, 이름, 오시는 길)', async () => {
    await renderAt('#/elder');
    expect(screen.getByText('날짜와 시간')).toBeTruthy();
    expect(screen.getByText(venue.address)).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(fullName(bride));
    expect(screen.getByText('오시는 길')).toBeTruthy();
    expect(screen.getByRole('heading', { name: '이렇게 오세요' })).toBeTruthy();
  });
});
