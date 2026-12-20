/**
 * 배포 전 '하얀 화면' 방지 스모크 테스트
 * (mobile-wedding-card-skill 의 test_render_jsdom.js 를 React 버전으로)
 */
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { weddingConfig } from '@/entities/wedding';

async function renderAt(hash: string) {
  window.location.hash = hash;
  await act(async () => {
    render(<App />);
  });
}

afterEach(cleanup);

const { groom } = weddingConfig;

describe('모든 페이지가 빈 화면 없이 그려진다', () => {
  it('친구용: 표지 → 인사말 → 일시 → 갤러리 → 오시는 길 → 식순 → 계좌 → 공유', async () => {
    await renderAt('#/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of [weddingConfig.greetingTitle.join(''), '4월 24일', '우리의 시간', '오시는 길', '혼례 순서', '전해 주세요', '청첩장 공유하기']) {
      expect(headings.some((h) => h.includes(title))).toBe(true);
    }
    expect(screen.getAllByRole('button', { name: /크게 보기/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole('img', { name: /도보/ })).toBeTruthy();
    expect(screen.getByText('신랑 측')).toBeTruthy();
    expect(screen.getAllByText(weddingConfig.venue.name).length).toBeGreaterThan(0);
    expect(screen.getByText(weddingConfig.ceremony[2].title)).toBeTruthy();
    expect(screen.getByLabelText(/결혼식/)).toBeTruthy();
  });

  it('예전 큰 글씨 주소(#/elder)로 들어와도 청첩장이 보인다', async () => {
    await renderAt('#/elder');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
  });
});
